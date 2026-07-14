"use client";

import { deleteProject } from "@/app/admin/projects/actions";

export default function DeleteProjectButton({ id, title }) {
    const action = deleteProject.bind(null, id);

    return (
        <form action={action} onSubmit={(event) => {
            if (!window.confirm(`Delete “${title}”? This cannot be undone.`)) event.preventDefault();
        }}>
            <button type="submit" className="border-2 border-red-700 px-3 py-2 font-mono text-sm text-red-700 hover:bg-red-700 hover:text-white">Delete</button>
        </form>
    );
}
