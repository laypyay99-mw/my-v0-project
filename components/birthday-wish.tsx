'use client';

import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '@/lib/firebase'; 
import EmojiPicker, { Theme } from 'emoji-picker-react';

interface Reply {
  name: string;
  text: string;
  createdAt: string;
}

interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: any;
  replies?: Reply[];
}

export default function BirthdayWishWall() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'birthday_wishes'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const wishesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Wish[];
      setWishes(wishesData);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'birthday_wishes'), {
        name,
        message,
        createdAt: serverTimestamp(),
      });
      setName('');
      setMessage('');
      setShowEmojiPicker(false);
    } catch (error) {
      console.error("Error adding birthday wish: ", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent, wishId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setIsReplying(true);
    try {
      const wishRef = doc(db, 'birthday_wishes', wishId);
      await updateDoc(wishRef, {
        replies: arrayUnion({
          name: 'EiPyaeHmueKhin',
          text: replyText,
          createdAt: new Date().toISOString(),
        })
      });
      setReplyingTo(null);
      setReplyText('');
    } catch (error) {
      console.error("Error adding reply: ", error);
    } finally {
      setIsReplying(false);
    }
  };

  const formatTime = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    if (timestamp.toDate) {
      const date = timestamp.toDate();
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return '';
  };

  const formatReplyTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <section className="py-10 md:py-24 bg-purple-50 text-neutral-900 border-t border-purple-100" id="birthday-wishes">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-16">
          <h2 className="text-2xl md:text-5xl font-display font-bold text-[#b638ca] mb-2 md:mb-4">
            🎉 Birthday Guestbook 🎂
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm md:text-lg">
            ဒီလက ကျွန်တော့်ရဲ့ မွေးလလေးမို့လို့... သူငယ်ချင်းတွေနဲ့ ဧည့်သည်တော်တွေရဲ့ အမှတ်တရ ဆုတောင်းစကားလေးတွေ ချန်ထားခဲ့ပေးပါဦးနော်!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {/* Form အပိုင်း */}
          <div className="md:col-span-1 bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 shadow-xl shadow-purple-900/5 h-fit">
            <h3 className="text-lg md:text-2xl font-bold text-purple-900 mb-4 md:mb-6">Leave a Wish ✨</h3>
            <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4 mb-4 md:mb-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 md:p-4 rounded-xl bg-purple-50 border border-purple-100 focus:border-[#b638ca] outline-none transition text-sm md:text-base"
                />
              </div>
              <div className="relative" ref={pickerRef}>
                <textarea
                  placeholder="Your Birthday Message..."
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 md:p-4 pr-10 md:pr-12 rounded-xl bg-purple-50 border border-purple-100 focus:border-[#b638ca] outline-none transition text-sm md:text-base leading-relaxed break-words"
                />
                
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="absolute right-2 bottom-3 text-lg md:text-xl hover:scale-110 transition-transform bg-white p-1.5 md:p-2 rounded-lg border border-purple-100 shadow-sm"
                  title={showEmojiPicker ? "Close Emoji" : "Open Emoji"}
                >
                  {showEmojiPicker ? '❌' : '😀'}
                </button>

                {showEmojiPicker && (
                  <div className="absolute right-0 top-full mt-2 z-50 shadow-2xl w-[280px] md:w-auto">
                    <EmojiPicker 
                      theme={Theme.LIGHT} 
                      width="100%"
                      height={350}
                      onEmojiClick={(emojiData) => {
                        setMessage((prev) => prev + emojiData.emoji);
                      }}
                    />
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 md:py-4 rounded-xl font-bold text-white bg-gradient-to-r from-pink-500 to-[#b638ca] hover:opacity-90 transition-all shadow-lg shadow-pink-500/20 disabled:opacity-50 text-sm md:text-lg"
              >
                {isSubmitting ? 'Posting...' : 'Post Wish'}
              </button>
            </form>

            <div className="border-t border-purple-100 pt-4 md:pt-6 mt-4 md:mt-6">
                <p className="text-xs md:text-sm text-neutral-500 mb-2 md:mb-3">Want to send a gift?</p>
                <a href="https://drive.google.com/file/d/19bcbZk8L8G1JfsEUVpezu1nSwkM4x1LA/view?usp=sharing" target="_blank" className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-pink-500 hover:text-pink-600 transition">
                  🎁 EiPyae's Birthday Wishlist
                </a>
            </div>
          </div>

          {/* ဆုတောင်းစာ ကတ်ပြားများ ပြမည့်အပိုင်း */}
          <div className="md:col-span-2 max-h-[450px] md:max-h-[600px] overflow-y-auto pr-1 md:pr-4 custom-scrollbar">
            <div className="grid sm:grid-cols-1 gap-4 md:gap-6 auto-rows-max">
              {wishes.length === 0 ? (
                <p className="text-neutral-500 text-center py-8 md:py-20 bg-white rounded-2xl md:rounded-3xl border-2 border-dashed border-purple-200 text-sm md:text-base">
                  ပထမဆုံး ဆုတောင်းပေးသူ ဖြစ်ပါစေ! ✨
                </p>
              ) : (
                wishes.map((wish) => (
                  <div key={wish.id} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-purple-100 shadow-lg shadow-purple-900/5">
                    <div className="mb-3 md:mb-4">
                      <p className="text-neutral-800 whitespace-pre-wrap break-words w-full text-sm md:text-lg font-medium leading-normal md:leading-relaxed">
                        {wish.message}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4 mt-3 border-t border-purple-50 pt-3">
                        <p className="text-xs md:text-base font-bold text-[#b638ca]">- {wish.name}</p>
                        <span className="text-[10px] md:text-sm text-neutral-400 font-medium whitespace-nowrap">
                          {formatTime(wish.createdAt)}
                        </span>
                      </div>
                    </div>

                    {wish.replies && wish.replies.length > 0 && (
                      <div className="mt-3 md:mt-4 pl-3 md:pl-4 border-l-2 border-purple-100 space-y-2 md:space-y-3">
                        {wish.replies.map((reply, index) => (
                          <div key={index} className="bg-purple-50/50 p-2.5 md:p-4 rounded-xl md:rounded-2xl">
                            <p className="text-neutral-700 text-xs md:text-sm whitespace-pre-wrap break-words w-full leading-normal md:leading-relaxed">
                              {reply.text}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mt-2 pt-1.5 md:pt-2 border-t border-purple-100/50">
                              <p className="text-[11px] md:text-xs font-bold text-pink-500">- {reply.name}</p>
                              <span className="text-[9px] md:text-xs text-neutral-400 font-medium">{formatReplyTime(reply.createdAt)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 md:mt-6 pt-3 md:pt-4 border-t border-purple-50">
                      {replyingTo === wish.id ? (
                        <form onSubmit={(e) => handleReplySubmit(e, wish.id)} className="space-y-2 md:space-y-3 bg-purple-50/50 p-3 md:p-4 rounded-xl md:rounded-2xl">
                          <textarea
                            placeholder="Write a reply as EiPyaeHmueKhin..."
                            required
                            rows={2}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="w-full p-2.5 md:p-3 text-xs md:text-sm rounded-xl bg-white border border-purple-200 focus:border-[#b638ca] outline-none transition leading-relaxed break-words"
                          />
                          <div className="flex gap-2 md:gap-3">
                            <button
                              type="submit"
                              disabled={isReplying}
                              className="px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm rounded-lg md:rounded-xl font-bold text-white bg-[#b638ca] hover:bg-purple-700 transition disabled:opacity-50 shadow-md shadow-purple-500/20"
                            >
                              {isReplying ? 'Replying...' : 'Reply'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplyingTo(null);
                                setReplyText('');
                              }}
                              className="px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm rounded-lg md:rounded-xl font-semibold text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          onClick={() => setReplyingTo(wish.id)}
                          className="text-xs md:text-sm text-neutral-500 hover:text-[#b638ca] font-bold transition flex items-center gap-1.5 bg-purple-50 px-2.5 md:px-4 py-1.5 md:py-2 rounded-full hover:bg-purple-100"
                        >
                          ↩️ Reply
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}