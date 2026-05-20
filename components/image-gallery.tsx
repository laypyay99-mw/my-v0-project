
"use client"

import { useState, useEffect, MouseEvent, useRef } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Sparkles, X, Heart, MessageCircle, CornerDownRight } from "lucide-react"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { db } from "@/lib/firebase";
import { collection, onSnapshot, doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";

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

interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  likes: string[];
  comments: Comment[];
}

export function ImageGallery() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [commenterName, setCommenterName] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);

  // States for modal interaction
  const [showComments, setShowComments] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('center center');

  useEffect(() => {
    const artworksCollection = collection(db, "artworks");
    const unsubscribe = onSnapshot(artworksCollection, (snapshot) => {
      const artworksList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        likes: doc.data().likes || [],
        comments: doc.data().comments || [],
      })) as Artwork[];
      setArtworks(artworksList);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let storedUserId = localStorage.getItem('anonymousUserId');
    if (!storedUserId) {
      storedUserId = `anonymous-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem('anonymousUserId', storedUserId);
    }
    setUserId(storedUserId);
  }, []);
  
  useEffect(() => {
    setShowComments(false);
    setIsZoomed(false);
    setReplyingTo(null);
  }, [selectedIndex]);

  const selectedArtwork = selectedIndex !== null ? artworks[selectedIndex] : null

  const handleLike = async (e: React.MouseEvent, artworkId: string) => {
    e.stopPropagation();
    if (!userId) return;

    const originalArtworks = [...artworks];
    const artworkIndex = artworks.findIndex(art => art.id === artworkId);
    if (artworkIndex === -1) return;

    const updatedArtworks = JSON.parse(JSON.stringify(artworks));
    const artworkToUpdate = updatedArtworks[artworkIndex];
    const isLiked = artworkToUpdate.likes.includes(userId);

    if (isLiked) {
      artworkToUpdate.likes = artworkToUpdate.likes.filter((id: string) => id !== userId);
    } else {
      artworkToUpdate.likes.push(userId);
    }
    setArtworks(updatedArtworks);

    const artworkRef = doc(db, "artworks", artworkId);
    try {
      if (isLiked) {
        await updateDoc(artworkRef, { likes: arrayRemove(userId) });
      } else {
        await updateDoc(artworkRef, { likes: arrayUnion(userId) });
      }
    } catch (error) {
      console.error("Error updating likes: ", error);
      setArtworks(originalArtworks);
    }
  };

  const handleComment = async (artworkId: string) => {
    if (commentInput.trim() === "") return;

    const artworkRef = doc(db, "artworks", artworkId);
    const newComment: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      user: commenterName.trim() === "" ? "Anonymous" : commenterName,
      text: commentInput,
      timestamp: new Date(),
      replies: [],
    };

    await updateDoc(artworkRef, { comments: arrayUnion(newComment) });
    setCommentInput("");
    setCommenterName("");
  };

  const handleReply = async (artworkId: string, parentCommentId: string) => {
    if (replyInput.trim() === "") return;
    
    const artworkRef = doc(db, "artworks", artworkId);
    const newReply: Reply = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        user: "EiPyaeHmueKhin",
        text: replyInput,
        timestamp: new Date(),
    };

    const artwork = artworks.find(art => art.id === artworkId);
    if (artwork) {
        const updatedComments = artwork.comments.map(comment => {
            if (comment.id === parentCommentId) {
                return {
                    ...comment,
                    replies: [...(comment.replies || []), newReply]
                };
            }
            return comment;
        });
        await updateDoc(artworkRef, { comments: updatedComments });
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
  
  const groupedArtworks: { [key: string]: Artwork[] } = artworks.reduce((acc, artwork) => {
    const category = artwork.category || "Uncategorized";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(artwork);
    return acc;
  }, {} as { [key: string]: Artwork[] });

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-secondary-foreground">My Artwork</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Art Gallery
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Click on any painting to see it bigger and learn more about it!
          </p>
        </div>

        {isLoading ? (
          <div className="text-center">
            <p>Loading artworks...</p>
          </div>
        ) : Object.keys(groupedArtworks).length === 0 ? (
          <div className="text-center">
            <p>No artworks found in the gallery.</p>
          </div>
        ) : (
          Object.entries(groupedArtworks).map(([category, artworksInCategory]) => (
            <div key={category} className="mb-12">
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "var(--font-display)" }}>
                {category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
                {artworksInCategory.map((artwork, index) => {
                  const globalIndex = artworks.findIndex(a => a.id === artwork.id);
                  return (
                  <div key={artwork.id} className="flex flex-col">
                     <div className="text-center mb-2">
                      <h3 className="font-bold text-lg text-foreground" style={{ fontFamily: "var(--font-display)" }}>{artwork.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 h-10">{artwork.description}</p>
                    </div>
                    <button
                      onClick={() => setSelectedIndex(globalIndex)}
                      className="group relative aspect-square overflow-hidden rounded-2xl border-4 border-secondary bg-card shadow-lg transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:border-primary hover:z-10 focus:outline-none focus:ring-4 focus:ring-primary/50"
                    >
                      <Image
                        src={artwork.imageUrl}
                        alt={artwork.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </button>
                    
                    <div className="mt-3 flex items-center justify-center gap-2">
                       <button
                        onClick={(e) => handleLike(e, artwork.id)}
                        className={`flex items-center justify-center gap-2 rounded-full py-2 px-4 transition-all duration-300 ${
                          userId && artwork.likes.includes(userId)
                            ? "bg-primary text-primary-foreground scale-105"
                            : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                        }`}
                      >
                        <Heart
                          className={`h-5 w-5 transition-all duration-300 ${
                            userId && artwork.likes.includes(userId)
                              ? "fill-primary-foreground text-primary-foreground scale-110"
                              : "text-primary hover:scale-125"
                          }`}
                        />
                        <span className="font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>
                          {artwork.likes.length}
                        </span>
                      </button>
                      <button
                        onClick={() => setSelectedIndex(globalIndex)}
                        className="flex items-center justify-center gap-2 rounded-full py-2 px-4 bg-secondary text-secondary-foreground hover:bg-primary/20 transition-all duration-300"
                      >
                        <MessageCircle className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>
                          {artwork.comments.length}
                        </span>
                      </button>
                    </div>

                  </div>
                )})
              }
              </div>
            </div>
          ))
        )}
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
            <DialogTitle>{selectedArtwork?.title || "Artwork"}</DialogTitle>
          </VisuallyHidden>
          
          <button onClick={() => setSelectedIndex(null)} className="absolute top-4 right-4 z-50 rounded-full bg-secondary p-2 text-secondary-foreground transition-all hover:bg-muted hover:scale-110 focus:outline-none">
              <X className="h-8 w-8" />
          </button>

          {selectedArtwork && (
            <div className="w-full flex flex-col items-center pt-8 md:pt-12">
              <div className="w-full max-w-3xl flex-shrink-0 text-center mb-4">
                <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                  {selectedArtwork.title}
                </h3>
                <p className="text-muted-foreground mt-1 leading-relaxed">
                  {selectedArtwork.description}
                </p>
              </div>

              <div 
                className="relative w-full max-w-5xl h-auto max-h-[50vh] flex-shrink-0 flex items-center justify-center cursor-pointer"
                onClick={handleImageClick}
              >
                  <Image
                    src={selectedArtwork.imageUrl}
                    alt={selectedArtwork.title}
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
                  onClick={(e) => handleLike(e, selectedArtwork.id)}
                  className={`flex items-center justify-center gap-2 rounded-full py-2 px-4 transition-all duration-300 ${userId && selectedArtwork.likes.includes(userId)? "bg-primary text-primary-foreground scale-105": "bg-secondary text-secondary-foreground hover:bg-muted"}`}>
                  <Heart className={`h-5 w-5 ${userId && selectedArtwork.likes.includes(userId) ? "fill-primary-foreground text-primary-foreground" : "text-primary"}`} />
                  <span className="font-semibold text-sm">{selectedArtwork.likes.length}</span>
                </button>
                 <button 
                    onClick={() => setShowComments(!showComments)}
                    className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground hover:bg-muted px-4 py-2 transition-all duration-300"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{showComments ? 'Hide Comments' : `Show Comments (${selectedArtwork.comments.length})`}</span>
                  </button>
              </div>
              
              <div className={`w-full max-w-3xl transition-all duration-500 ease-in-out ${showComments ? 'opacity-100 max-h-[1000px] mt-4' : 'opacity-0 max-h-0'} overflow-hidden`}>
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="text-lg font-bold mb-4 text-card-foreground">Comments</h4>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {selectedArtwork.comments.map((comment, index) => (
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
                                        onClick={() => handleReply(selectedArtwork.id, comment.id)}
                                        className="bg-primary text-primary-foreground rounded-full px-6 py-2 font-semibold transition-transform hover:scale-105"
                                        >
                                        Reply
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        ))}
                        {selectedArtwork.comments.length === 0 && (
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
                            onClick={() => handleComment(selectedArtwork.id)}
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
