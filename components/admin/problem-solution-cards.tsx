"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Card {
  id: number;
  prob: string;
  sol: string;
  color: string;
}

interface Props {
  cards: Card[];
  onUpdate: (index: number, field: string, value: string) => void;
  onRemove: (index: number) => void;
}

export function ProblemSolutionCards({ cards, onUpdate, onRemove }: Props) {
  return (
    <div className="grid gap-6 relative">
      <AnimatePresence initial={false}>
        {cards.map((card, index) => (
          <motion.div
            key={card.id || index}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 relative group bg-[#0a0a1a]/50 backdrop-blur-sm shadow-xl"
            style={{ 
              zIndex: cards.length - index,
              transformOrigin: "center center"
            }}
          >
            <button 
              onClick={() => onRemove(index)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none bg-red-500/10 rounded-full"
              title="Remove Card"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  <Label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Problem Statement</Label>
                </div>
                <Input 
                  value={card.prob}
                  onChange={(e) => onUpdate(index, "prob", e.target.value)}
                  placeholder="Enter problem..."
                  className="bg-white/5 border-white/10 focus:border-red-500/40 focus:ring-1 focus:ring-red-500/20 h-11 transition-all"
                />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <Label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Aura Solution</Label>
                </div>
                <Input 
                  value={card.sol}
                  onChange={(e) => onUpdate(index, "sol", e.target.value)}
                  placeholder="Enter solution..."
                  className="bg-white/5 border-white/10 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 h-11 transition-all"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      {cards.length === 0 && (
        <div className="text-center p-12 border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]">
          <p className="text-gray-500 italic">No cards added yet. Click 'Add Card' to begin.</p>
        </div>
      )}
    </div>
  );
}
