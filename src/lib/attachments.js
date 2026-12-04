import { supabase } from "./supabaseClient";

export async function openAttachment(path) {
    if (!path) return;

    const newTab = window.open("", "_blank", "noopener,noreferrer");

    // Direct URL (imgbb)
    if (/^https?:\/\//i.test(path)) {
        if (newTab) newTab.location.href = path;
        return;
    }

    // Fallback for older Supabase Storage relative paths
    const { data, error } = await supabase.storage
        .from("attachments")
        .createSignedUrl(path, 60);

    if (error || !data?.signedUrl) {
        console.error(error);
        newTab?.close();
        alert("Could not open the attachment.");
        return;
    }

    if (newTab) newTab.location.href = data.signedUrl;
}