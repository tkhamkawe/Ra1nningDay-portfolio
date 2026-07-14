"use client";

import { useRef, useState } from "react";

export default function CloudinaryImageField({ label, name, defaultValue = "", helpText }) {
    const [value, setValue] = useState(defaultValue);
    const [status, setStatus] = useState("");
    const inputRef = useRef(null);

    async function uploadFiles(event) {
        const files = Array.from(event.target.files || []);
        if (!files.length) return;

        setStatus("Uploading images…");
        try {
            const signatureResponse = await fetch("/api/admin/cloudinary-signature", { method: "POST" });
            const signatureData = await signatureResponse.json();
            if (!signatureResponse.ok) throw new Error(signatureData.error);

            const uploadedUrls = await Promise.all(files.map(async (file) => {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("api_key", signatureData.apiKey);
                formData.append("timestamp", signatureData.timestamp);
                formData.append("folder", signatureData.folder);
                formData.append("signature", signatureData.signature);
                const response = await fetch(`https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`, { method: "POST", body: formData });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error?.message || "Cloudinary upload failed.");
                return result.secure_url;
            }));

            setValue((current) => [current.trim(), ...uploadedUrls].filter(Boolean).join("\n"));
            setStatus(`${uploadedUrls.length} image${uploadedUrls.length > 1 ? "s" : ""} uploaded.`);
        } catch (error) {
            setStatus(error.message || "Upload failed.");
        } finally {
            event.target.value = "";
        }
    }

    return (
        <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2"><label htmlFor={name} className="font-mono font-bold">{label}</label><button type="button" onClick={() => inputRef.current?.click()} className="font-mono text-sm border-2 border-foreground px-3 py-1 hover:bg-primary hover:text-primary-foreground">Upload to Cloudinary</button></div>
            <input ref={inputRef} type="file" accept="image/*" multiple onChange={uploadFiles} className="sr-only" />
            <textarea id={name} name={name} value={value} onChange={(event) => setValue(event.target.value)} rows={4} className="w-full border-2 border-foreground bg-background p-3 font-mono text-sm text-foreground" placeholder="One image URL per line" />
            <p className="font-mono text-xs text-muted-foreground">{status || helpText || "You can also paste one URL per line."}</p>
        </div>
    );
}
