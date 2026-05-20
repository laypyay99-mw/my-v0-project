
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { db, auth } from "@/lib/firebase";
import { addDoc, collection, onSnapshot } from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const achievementCategories = ["Academic", "Sports", "Arts", "Leadership", "Community Service", "Competitions"];
const artGalleryCategories = ["Painting", "Sketch", "Digital Art"];
const myProjectsCategories = ['School Projects', 'Handmade Crafts', 'DIY Activities'];

interface Comment {
  user: string;
  text: string;
  timestamp: Date;
}

interface Post {
  id: string;
  title: string;
  category: string;
  likes: string[];
  comments: Comment[];
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Art Gallery");
  const [artGalleryCategory, setArtGalleryCategory] = useState("Painting");
  const [achievementCategory, setAchievementCategory] = useState("Academic");
  const [myProjectsCategory, setMyProjectsCategory] = useState("School Projects");
  const [image, setImage] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [artworks, setArtworks] = useState<Post[]>([]);
  const [achievements, setAchievements] = useState<Post[]>([]);
  const [projects, setProjects] = useState<Post[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        router.push("/admin/login");
      }
    });

    const artworksUnsub = onSnapshot(collection(db, "artworks"), (snapshot) => {
      setArtworks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post)));
    });
    const achievementsUnsub = onSnapshot(collection(db, "achievements"), (snapshot) => {
      setAchievements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post)));
    });
    const projectsUnsub = onSnapshot(collection(db, "projects"), (snapshot) => {
        setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post)));
    });

    return () => {
      unsubscribe();
      artworksUnsub();
      achievementsUnsub();
      projectsUnsub();
    };
  }, [router]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const uploadToImgBB = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const API_KEY = "cd89cbbad48f9cb9fc8a7de297e2afc1";
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${API_KEY}`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    if (data.success) {
      return data.data.medium?.url || data.data.thumb?.url || data.data.url;
    } else {
      throw new Error("ImgBB Upload Failed: " + data.error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!image || !title) return alert("Title and image are required");
    setIsUploading(true);
    try {
      const imageUrl = await uploadToImgBB(image);
      let collectionName;
      let subCategory;
      if (category === "Art Gallery") {
        collectionName = "artworks";
        subCategory = artGalleryCategory;
      } else if (category === "Achievements") {
        collectionName = "achievements";
        subCategory = achievementCategory;
      } else {
        collectionName = "projects";
        subCategory = myProjectsCategory;
      }

      await addDoc(collection(db, collectionName), {
        title: title,
        description: description,
        imageUrl: imageUrl,
        category: subCategory,
        createdAt: new Date().toISOString(),
        likes: [],
        comments: [],
      });
      alert("Upload successful!");
      setTitle("");
      setDescription("");
      setImage(null);
      (document.getElementById('image') as HTMLInputElement).value = '';
    } catch (error) {
      console.error("Error:", error);
      alert("Error: " + (error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const selectClassName = "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring mb-4";
  
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }


  return (
    <div className="container mx-auto py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader><CardTitle>Admin - New Post</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
              <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
              <label className="text-sm font-medium">Main Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClassName}>
                <option value="Art Gallery">Art Gallery</option>
                <option value="Achievements">Achievements</option>
                <option value="My Projects">My Projects</option>
              </select>
              <label className="text-sm font-medium">Sub Category</label>
              {category === "Art Gallery" ? (
                <select value={artGalleryCategory} onChange={(e) => setArtGalleryCategory(e.target.value)} className={selectClassName}>
                  {artGalleryCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              ) : category === "Achievements" ? (
                <select value={achievementCategory} onChange={(e) => setAchievementCategory(e.target.value)} className={selectClassName}>
                  {achievementCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              ) : (
                <select value={myProjectsCategory} onChange={(e) => setMyProjectsCategory(e.target.value)} className={selectClassName}>
                  {myProjectsCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              )}
              <label className="text-sm font-medium">Select Image</label>
              <Input id="image" type="file" onChange={handleImageChange} required />
              <Button type="submit" disabled={isUploading} className="w-full mt-4">
                {isUploading ? "Uploading..." : "Upload Now"}
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-8">
          <Card>
            <CardHeader><CardTitle>Artworks</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Likes</TableHead>
                    <TableHead>Comments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {artworks.map((artwork) => (
                    <TableRow key={artwork.id}>
                      <TableCell>{artwork.title}</TableCell>
                      <TableCell>{artwork.category}</TableCell>
                      <TableCell>{artwork.likes?.length ?? 0}</TableCell>
                      <TableCell>{artwork.comments?.length ?? 0}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Achievements</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Likes</TableHead>
                    <TableHead>Comments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {achievements.map((achievement) => (
                    <TableRow key={achievement.id}>
                      <TableCell>{achievement.title}</TableCell>
                      <TableCell>{achievement.category}</TableCell>
                      <TableCell>{achievement.likes?.length ?? 0}</TableCell>
                      <TableCell>{achievement.comments?.length ?? 0}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>My Projects</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Likes</TableHead>
                    <TableHead>Comments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell>{project.title}</TableCell>
                      <TableCell>{project.category}</TableCell>
                      <TableCell>{project.likes?.length ?? 0}</TableCell>
                      <TableCell>{project.comments?.length ?? 0}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
