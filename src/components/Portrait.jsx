import Image from "next/image";

// Drawn in the photo's own units. The view is 1138x1228 from (-24, 480); the 1080x1220 photo sits at (0, 480) in it.
const view = "-24 480 1138 1228";
const photoUnits = `scale(${1 / 1080} ${1 / 1220})`;

// The outer heights keep the name and intro in place; the picture stands on their bottom line and may reach left past its column.
export default function Portrait() {
    return (
        <div className="flex flex-col justify-end sm:h-[22rem] sm:items-end md:h-[25rem]">
            <div className="relative aspect-[1138/1228] w-full max-w-96 lg:w-88">
                <svg aria-hidden="true" viewBox={view} className="absolute inset-0 size-full">
                    {/* Hides where the photo ends at the right shoulder: past x 826, just clear of the hair, only the inside of the circle shows. */}
                    <clipPath id="portrait-clip" clipPathUnits="objectBoundingBox">
                        <rect width="826" height="1220" transform={photoUnits} />
                        <circle cx="540" cy="850" r="540" transform={photoUnits} />
                    </clipPath>
                    <path d="M153.6 1700a535 535 0 1 1 772.8 0z" className="fill-disc" />
                </svg>
                <div className="absolute left-[calc(100%*24/1138)] top-0 h-[calc(100%*1220/1228)] w-[calc(100%*1080/1138)]">
                    <Image
                        src="/portrait-color.webp"
                        alt="Palm in round glasses and a black T-shirt, looking to the side with one hand raised to the mouth"
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 640px) 334px, 364px"
                        className="[clip-path:url(#portrait-clip)]"
                    />
                </div>
                <svg aria-hidden="true" viewBox={view} className="absolute inset-0 size-full">
                    <path d="M-20 1703 1110 1700" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
            </div>
        </div>
    );
}
