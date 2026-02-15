"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useTextareaResize } from "@/hooks/use-textarea-resize";

interface ChatInputProps {
    onSend: (message: string) => void;
    placeholder?: string;
    disabled?: boolean;
}

export function ChatInput({ onSend, placeholder = "Type a message...", disabled = false }: ChatInputProps) {
    const [value, setValue] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    useTextareaResize(value, textareaRef);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!value.trim() || disabled) return;

        onSend(value);
        setValue("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="relative w-full overflow-hidden rounded-2xl border border-white/20 bg-charcoal/50 backdrop-blur-md ring-offset-charcoal focus-within:ring-1 focus-within:ring-white focus-within:ring-offset-0 transition-colors"
        >
            <Textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                className="min-h-[50px] w-full resize-none border-0 bg-transparent px-4 py-3 pb-12 text-white placeholder:text-silver/50 focus-visible:ring-0"
            />
            <div className="absolute bottom-2 right-2">
                <Button
                    type="submit"
                    size="icon"
                    variant="default"
                    className="h-8 w-8 rounded-full bg-white text-charcoal hover:bg-silver"
                    disabled={!value.trim() || disabled}
                >
                    <ArrowUp className="h-4 w-4" />
                    <span className="sr-only">Send</span>
                </Button>
            </div>
        </form>
    );
}
