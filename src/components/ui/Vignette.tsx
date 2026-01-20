export const Vignette = () => {
    return (
        <div
            className="fixed inset-0 z-40 pointer-events-none mix-blend-multiply"
            style={{
                background: 'radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(26,26,26,0.5) 100%)'
            }}
        />
    )
}
