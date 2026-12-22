export default function PageTitle({ children }) {
    return (
        <h1 className="pb-8 pt-12 text-[2.75rem] font-bold leading-none tracking-[-0.035em] sm:pt-16 sm:text-6xl">
            {children}
        </h1>
    );
}
