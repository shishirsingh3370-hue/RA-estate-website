import { useEffect, useRef } from "react";

export const useTextareaResize = (
    value: string | undefined,
    ref: React.RefObject<HTMLTextAreaElement | null>
) => {
    useEffect(() => {
        const textarea = ref.current;
        if (!textarea) return;

        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    }, [value, ref]);
};
