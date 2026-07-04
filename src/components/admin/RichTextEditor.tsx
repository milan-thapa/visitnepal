"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import TiptapImage from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
  Link as LinkIcon,
  ImagePlus,
  Clipboard,
} from "lucide-react";
import { useState, useRef } from "react";
import ImageUpload, { type CloudinaryUploadResponse } from "@/components/admin/ImageUpload";
import DOMPurify from "dompurify";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  folder?: string;
}

export default function RichTextEditor({
  content,
  onChange,
  placeholder = "Start typing…",
  folder = "visit-nepal/content",
}: RichTextEditorProps) {
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showHtmlPaste, setShowHtmlPaste] = useState(false);
  const [htmlToPaste, setHtmlToPaste] = useState("");
  const linkInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: false,
      }),
      TiptapLink.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-blue-600 underline" },
      }),
      TiptapImage.configure({
        HTMLAttributes: { class: "rounded-lg max-w-full h-auto my-4" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content,
    immediatelyRender: true,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      const sanitizedHtml = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'code', 'pre', 'span', 'div'],
        ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'style', 'target', 'rel'],
        ALLOW_DATA_ATTR: false,
      });
      onChange(sanitizedHtml);
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose-base max-w-none focus:outline-none min-h-[200px] px-3 py-2",
        "aria-label": placeholder,
        "aria-multiline": "true",
        role: "textbox",
      },
      handlePaste: (view, event, slice) => {
        // Handle HTML paste from clipboard
        const htmlData = event.clipboardData?.getData('text/html');
        if (htmlData) {
          // Sanitize the pasted HTML
          const sanitizedHtml = DOMPurify.sanitize(htmlData, {
            ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'code', 'pre', 'span', 'div'],
            ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'style', 'target', 'rel'],
            ALLOW_DATA_ATTR: false,
          });
          editor.commands.insertContent(sanitizedHtml);
          return true;
        }
        return false;
      },
    },
  });

  if (!editor) return null;

  const addLink = () => {
    const url = linkUrl.trim();
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
      setLinkUrl("");
      setShowLinkInput(false);
    }
  };

  const handleImageUpload = (result: CloudinaryUploadResponse) => {
    editor.chain().focus().setImage({ src: result.secure_url, alt: "" }).run();
    setShowImageUpload(false);
  };

  const handlePasteHtml = () => {
    if (htmlToPaste.trim()) {
      const sanitizedHtml = DOMPurify.sanitize(htmlToPaste, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'code', 'pre', 'span', 'div'],
        ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'style', 'target', 'rel'],
        ALLOW_DATA_ATTR: false,
      });
      editor.commands.insertContent(sanitizedHtml);
      setHtmlToPaste("");
      setShowHtmlPaste(false);
    }
  };

  type ToolbarButton = {
    icon: React.ElementType;
    title: string;
    action: () => void;
    active?: boolean;
  };

  const toolbarButtons: (ToolbarButton | "divider")[] = [
    { icon: Bold, title: "Bold", action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive("bold") },
    { icon: Italic, title: "Italic", action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive("italic") },
    "divider",
    { icon: Heading1, title: "Heading 1", action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(), active: editor.isActive("heading", { level: 1 }) },
    { icon: Heading2, title: "Heading 2", action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive("heading", { level: 2 }) },
    { icon: Heading3, title: "Heading 3", action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), active: editor.isActive("heading", { level: 3 }) },
    "divider",
    { icon: List, title: "Bullet List", action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive("bulletList") },
    { icon: ListOrdered, title: "Ordered List", action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive("orderedList") },
    "divider",
    { icon: AlignLeft, title: "Align Left", action: () => editor.chain().focus().setTextAlign("left").run(), active: editor.isActive({ textAlign: "left" }) },
    { icon: AlignCenter, title: "Align Center", action: () => editor.chain().focus().setTextAlign("center").run(), active: editor.isActive({ textAlign: "center" }) },
    { icon: AlignRight, title: "Align Right", action: () => editor.chain().focus().setTextAlign("right").run(), active: editor.isActive({ textAlign: "right" }) },
    "divider",
    { icon: LinkIcon, title: "Add Link", action: () => { setShowLinkInput((v) => !v); setTimeout(() => linkInputRef.current?.focus(), 50); }, active: editor.isActive("link") },
    { icon: ImagePlus, title: "Insert Image", action: () => setShowImageUpload((v) => !v) },
    { icon: Clipboard, title: "Paste HTML", action: () => setShowHtmlPaste((v) => !v) },
    "divider",
    { icon: Undo, title: "Undo", action: () => editor.chain().focus().undo().run() },
    { icon: Redo, title: "Redo", action: () => editor.chain().focus().redo().run() },
  ];

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div
        role="toolbar"
        aria-label="Text formatting"
        className="bg-gray-50 border-b border-gray-200 p-2 flex flex-wrap gap-1 overflow-x-auto"
      >
        {toolbarButtons.map((btn, i) =>
          btn === "divider" ? (
            <div key={`div-${i}`} className="w-px bg-gray-300 mx-1 self-stretch" aria-hidden="true" />
          ) : (
            <button
              key={btn.title}
              type="button"
              onClick={btn.action}
              title={btn.title}
              aria-label={btn.title}
              aria-pressed={btn.active}
              className={`p-2 rounded hover:bg-gray-200 transition-colors ${btn.active ? "bg-gray-200" : ""}`}
            >
              <btn.icon className="h-4 w-4" aria-hidden="true" />
            </button>
          )
        )}
      </div>

      {/* Link Input */}
      {showLinkInput && (
        <div className="bg-gray-50 border-b border-gray-200 p-2 flex gap-2">
          <input
            ref={linkInputRef}
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
            aria-label="Link URL"
            className="flex-1 px-3 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); addLink(); }
              if (e.key === "Escape") { setShowLinkInput(false); setLinkUrl(""); }
            }}
          />
          <button
            type="button"
            onClick={addLink}
            className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => { setShowLinkInput(false); setLinkUrl(""); }}
            className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Image Upload Panel — uses Cloudinary, no window.prompt() */}
      {showImageUpload && (
        <div className="bg-gray-50 border-b border-gray-200 p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-700">Insert image</p>
            <button
              type="button"
              onClick={() => setShowImageUpload(false)}
              className="text-xs text-gray-500 hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
          <ImageUpload
            folder={folder}
            onUpload={handleImageUpload}
            onRemove={() => setShowImageUpload(false)}
          />
        </div>
      )}

      {/* HTML Paste Panel */}
      {showHtmlPaste && (
        <div className="bg-gray-50 border-b border-gray-200 p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-700">Paste HTML content</p>
            <button
              type="button"
              onClick={() => { setShowHtmlPaste(false); setHtmlToPaste(""); }}
              className="text-xs text-gray-500 hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
          <textarea
            value={htmlToPaste}
            onChange={(e) => setHtmlToPaste(e.target.value)}
            placeholder="Paste your HTML content here (e.g., from ChatGPT, Gemini, etc.)"
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] font-mono text-xs"
          />
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={handlePasteHtml}
              className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
            >
              Insert HTML
            </button>
          </div>
        </div>
      )}

      {/* Editor */}
      <div className="bg-white min-h-[200px]">
        <EditorContent editor={editor} />
        {/* Placeholder rendered when editor is empty */}
        {editor.isEmpty && (
          <p className="pointer-events-none absolute top-[52px] left-3 text-sm text-gray-400 select-none" aria-hidden="true">
            {placeholder}
          </p>
        )}
      </div>
    </div>
  );
}
