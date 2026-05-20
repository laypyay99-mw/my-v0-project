
"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Star, MessageCircle, X, Heart, CornerDownRight } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { db } from "@/lib/firebase"
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore"

interface Reply {
  id: string;
  user: string;
  text: string;
  timestamp: Date;
}

interface Comment {
  id: string;
  user: string;
  text: string;
  timestamp: Date;
  replies?: Reply[];
}

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  likes: string[];
  comments: Comment[];
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [commenterName, setCommenterName] = useState("");
  const [commentInput, setCommentInput] = useState("")
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState("");
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('center center');
  const [showComments, setShowComments] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null)
  const commentInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const projectsCollection = collection(db, "projects")
    const unsubscribe = onSnapshot(projectsCollection, (snapshot) => {
      const projectsList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        likes: doc.data().likes || [],
        comments: doc.data().comments || [],
      })) as Project[]
      setProjects(projectsList)
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    let storedUserId = localStorage.getItem('anonymousUserId');
    if (!storedUserId) {
      storedUserId = `anonymous-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem('anonymousUserId', storedUserId);
    }
    setUserId(storedUserId);
  }, []);
  
  useEffect(() => {
    setIsZoomed(false);
    setReplyingTo(null);
    setShowComments(false);
  }, [selectedIndex]);

  const selectedProject =
    selectedIndex !== null ? projects[selectedIndex] : null

  const handleLike = async (projectId: string) => {
    if (!userId) return;

    const originalProjects = [...projects];
    const projectIndex = projects.findIndex(proj => proj.id === projectId);
    if (projectIndex === -1) return;

    const updatedProjects = JSON.parse(JSON.stringify(projects));
    const projectToUpdate = updatedProjects[projectIndex];
    const isLiked = projectToUpdate.likes.includes(userId);

    if (isLiked) {
      projectToUpdate.likes = projectToUpdate.likes.filter((id: string) => id !== userId);
    } else {
      projectToUpdate.likes.push(userId);
    }
    setProjects(updatedProjects);

    const projectRef = doc(db, "projects", projectId);

    try {
      if (isLiked) {
        await updateDoc(projectRef, { likes: arrayRemove(userId) });
      } else {
        await updateDoc(projectRef, { likes: arrayUnion(userId) });
      }
    } catch (error) {
      console.error("Error updating likes: ", error);
      setProjects(originalProjects);
    }
  };

  const handleComment = async (projectId: string) => {
    if (commentInput.trim() === "") return

    const projectRef = doc(db, "projects", projectId)
    const newComment: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      user: commenterName.trim() === "" ? "Anonymous" : commenterName,
      text: commentInput,
      timestamp: new Date(),
      replies: [],
    }

    await updateDoc(projectRef, { comments: arrayUnion(newComment) })
    setCommentInput("")
    setCommenterName("");
  }

  const handleReply = async (projectId: string, parentCommentId: string) => {
    if (replyInput.trim() === "") return;
    
    const projectRef = doc(db, "projects", projectId);
    const newReply: Reply = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        user: "EiPyaeHmueKhin",
        text: replyInput,
        timestamp: new Date(),
    };

    const project = projects.find(proj => proj.id === projectId);
    if (project) {
        const updatedComments = project.comments.map(comment => {
            if (comment.id === parentCommentId) {
                return {
                    ...comment,
                    replies: [...(comment.replies || []), newReply]
                };
            }
            return comment;
        });
        await updateDoc(projectRef, { comments: updatedComments });
        setReplyInput("");
        setReplyingTo(null);
    }
  };
  
  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isZoomed) {
        setIsZoomed(false);
    } else {
        const { currentTarget, clientX, clientY } = e;
        const { top, left, width, height } = currentTarget.getBoundingClientRect();
        const x = ((clientX - left) / width) * 100;
        const y = ((clientY - top) / height) * 100;
        setZoomOrigin(`${x}% ${y}%`);
        setIsZoomed(true);
    }
  };

  const groupedProjects: { [key: string]: Project[] } = projects.reduce((acc, project) => {
    const category = project.category || "Uncategorized";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(project);
    return acc;
  }, {} as { [key: string]: Project[] });

  if (isLoading) {
    return (
      <div className="text-center py-24">
        <p>Loading projects...</p>
      </div>
    )
  }

  return (
    <section id="projects" className="relative py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
            <Star className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">School Work</span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            My Projects
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Here are some of my favorite school projects. I worked really hard on each one!
          </p>
        </div>

        <div className="relative">
        {Object.entries(groupedProjects).map(([category, projectsInCategory]) => (
            <div key={category} className="mb-12">
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "var(--font-display)" }}>
                {category}
              </h3>
              <div
                ref={sliderRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {projectsInCategory.map((project, index) => {
                  const globalIndex = projects.findIndex(a => a.id === project.id);
                  return (
                  <motion.button
                    key={project.id}
                    onClick={() => setSelectedIndex(globalIndex)}
                    className="group relative block w-full aspect-[3/4] overflow-hidden rounded-2xl border-4 border-secondary bg-card shadow-lg transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:border-primary focus:outline-none focus:ring-4 focus:ring-primary/50"
                    layoutId={`project-card-${project.id}`}
                  >
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <motion.h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-display)" }}
                        layoutId={`project-title-${project.id}`}
                      >
                        {project.title}
                      </motion.h3>
                    </div>
                  </motion.button>
                )})}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={(open) => {
        if (!open) {
          setSelectedIndex(null);
        }
      }}>
        <DialogContent 
          className="w-full h-full max-w-none max-h-none p-4 bg-background border-0 text-foreground rounded-none flex flex-col items-center justify-start overflow-y-auto"
          onClick={(e) => e.target === e.currentTarget && setSelectedIndex(null)}
        >
          <VisuallyHidden>
            <DialogTitle>{selectedProject?.title || "Project"}</DialogTitle>
          </VisuallyHidden>
          
          <button onClick={() => setSelectedIndex(null)} className="absolute top-4 right-4 z-50 rounded-full bg-secondary p-2 text-secondary-foreground transition-all hover:bg-muted hover:scale-110 focus:outline-none">
              <X className="h-8 w-8" />
          </button>

          {selectedProject && (
            <div className="w-full flex flex-col items-center pt-8 md:pt-12">
              <div className="w-full max-w-3xl flex-shrink-0 text-center mb-4">
                <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                  {selectedProject.title}
                </h3>
                <p className="text-muted-foreground mt-1 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div 
                className="relative w-full max-w-5xl h-auto max-h-[50vh] flex-shrink-0 flex items-center justify-center cursor-pointer"
                onClick={handleImageClick}
              >
                  <Image
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    width={1920}
                    height={1080}
                    className="object-contain transition-transform duration-300 ease-in-out w-auto h-auto max-w-full max-h-[50vh]"
                    style={{
                      transform: isZoomed ? 'scale(1.5)' : 'scale(1)',
                      transformOrigin: zoomOrigin,
                      cursor: isZoomed ? 'zoom-out' : 'zoom-in',
                    }}
                  />
              </div>

              <div className="w-full max-w-3xl flex-shrink-0 text-center mt-4 flex items-center justify-center gap-4">
                <button
                  onClick={() => handleLike(selectedProject.id)}
                  className={`flex items-center justify-center gap-2 rounded-full py-2 px-4 transition-all duration-300 ${userId && selectedProject.likes.includes(userId)? "bg-primary text-primary-foreground scale-105": "bg-secondary text-secondary-foreground hover:bg-muted"}`}>
                  <Heart className={`h-5 w-5 ${userId && selectedProject.likes.includes(userId) ? "fill-primary-foreground text-primary-foreground" : "text-primary"}`} />
                  <span className="font-semibold text-sm">{selectedProject.likes.length}</span>
                </button>
                 <button 
                    onClick={() => setShowComments(!showComments)}
                    className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground hover:bg-muted px-4 py-2 transition-all duration-300"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{showComments ? 'Hide Comments' : `Show Comments (${selectedProject.comments.length})`}</span>
                  </button>
              </div>
              
              <div className={`w-full max-w-3xl transition-all duration-500 ease-in-out ${showComments ? 'opacity-100 max-h-[1000px] mt-4' : 'opacity-0 max-h-0'} overflow-hidden`}>
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="text-lg font-bold mb-4 text-card-foreground">Comments</h4>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {selectedProject.comments.map((comment, index) => (
                        <div key={comment.id || index} className="border-b border-border pb-4">
                            <p className="font-semibold text-sm text-card-foreground">{comment.user}</p>
                            <p className="text-xs text-muted-foreground mb-1">
                              {new Date((comment.timestamp as any)?.seconds * 1000 || comment.timestamp).toLocaleString()}
                            </p>
                            <p className="text-card-foreground">{comment.text}</p>
                            <button onClick={() => setReplyingTo(prev => prev === comment.id ? null : comment.id)} className="text-xs text-primary hover:underline">Reply</button>

                            {comment.replies && comment.replies.length > 0 && (
                                <div className="ml-6 mt-4 space-y-4">
                                    {comment.replies.map((reply, replyIndex) => (
                                        <div key={reply.id || replyIndex} className="flex items-start gap-2">
                                            <CornerDownRight className="w-4 h-4 mt-1 text-muted-foreground"/>
                                            <div className="flex-1">
                                                <p className="font-semibold text-sm text-card-foreground">{reply.user}</p>
                                                <p className="text-xs text-muted-foreground mb-1">
                                                  {new Date((reply.timestamp as any)?.seconds * 1000 || reply.timestamp).toLocaleString()}
                                                </p>
                                                <p className="text-card-foreground">{reply.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {replyingTo === comment.id && (
                                <div className="mt-4 ml-6">
                                    <div className="flex gap-2">
                                        <input
                                        type="text"
                                        value={replyInput}
                                        onChange={(e) => setReplyInput(e.target.value)}
                                        placeholder="Write a reply..."
                                        className="flex-grow bg-input rounded-full px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <button
                                        onClick={() => handleReply(selectedProject.id, comment.id)}
                                        className="bg-primary text-primary-foreground rounded-full px-6 py-2 font-semibold transition-transform hover:scale-105"
                                        >
                                        Reply
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        ))}
                        {selectedProject.comments.length === 0 && (
                          <p className="text-muted-foreground text-center py-4">No comments yet.</p>
                        )}
                    </div>
                    
                    <div className="mt-4 space-y-2">
                        <input
                            type="text"
                            value={commenterName}
                            onChange={(e) => setCommenterName(e.target.value)}
                            placeholder="Your name (defaults to Anonymous)"
                            className="w-full bg-input rounded-full px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <div className="flex gap-2">
                            <input
                            ref={commentInputRef}
                            type="text"
                            value={commentInput}
                            onChange={(e) => setCommentInput(e.target.value)}
                            placeholder="Add a comment..."
                            className="flex-grow bg-input rounded-full px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button
                            onClick={() => handleComment(selectedProject.id)}
                            className="bg-primary text-primary-foreground rounded-full px-6 py-2 font-semibold transition-transform hover:scale-105"
                            >
                            Post
                            </button>
                        </div>
                    </div>
                  </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
