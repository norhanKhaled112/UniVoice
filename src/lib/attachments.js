import { supabase } from "./supabaseClient";

export async function openAttachment(path) {
    const newTab = window.open("", "_blank");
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