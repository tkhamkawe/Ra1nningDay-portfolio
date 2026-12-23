import Image from "next/image";

// The stroke is the K from src/app/icon.svg, placed in the photo's own 1080x1320 space, so both scale together.
// The frame crops only empty space, shirt and forearm: the photo hangs from the top right on phones and fills the height from `sm` up.
export default function Portrait() {
    return (
        <div className="relative h-[19rem] overflow-hidden rounded bg-panel sm:h-[22rem] md:h-[25rem]">
            <div className="absolute right-0 top-0 aspect-[1080/1320] w-full max-w-[21rem] sm:-left-[4%] sm:right-auto sm:h-full sm:w-auto sm:max-w-none">
                <svg aria-hidden="true" viewBox="0 0 1080 1320" className="absolute inset-0 size-full overflow-visible fill-mark">
                    <path d="M15.5 17.5 22 11.5h5.5L20.5 18l7.5 8h-5.5z" transform="translate(-1540 -1150) scale(98)" />
                </svg>
                <Image
                    src="/portrait.webp"
                    alt="Black-and-white portrait of Palm in round glasses and a dark T-shirt, looking to the side with one hand raised to the mouth"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="336px"
                />
            </div>
        </div>
    );
}
