import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
export default function NewNoteDialog({ onCreate }) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({ title: "", content: "" });

    async function submit(e) {
        e.preventDefault();
        if (!form.title.trim()) return;
        try {
            // onCreate may return a promise (it's async in the parent) or a plain value.
            await Promise.resolve(onCreate(form));
            setForm({ title: "", content: "" });
            setOpen(false);
        } catch (err) {
            // optionally handle creation errors (e.g., show a message)
            console.error('Failed to create note', err);
        }
    }

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">New Note</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed top-1/2 left-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg focus:outline-none">
                    <Dialog.Title className="text-lg font-medium mb-4">Create New Note</Dialog.Title>
                    <form onSubmit={submit} className="space-y-4">
                        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-2 border border-slate-300 rounded" />
                        <Textarea placeholder="Content" rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full p-2 border border-slate-300 rounded" />
                        <div className="flex gap-2">
                            <Button type="submit" className="bg-green-600 hover:bg-green-700">Create</Button>
                            <Button type="button" className="bg-slate-600 hover:bg-slate-700" onClick={() => setOpen(false)}>Cancel</Button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
