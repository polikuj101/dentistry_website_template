export const NoiseOverlay = () => {
    return (
        <div
            className="fixed inset-0 z-50 pointer-events-none opacity-[0.03]"
            style={{
                backgroundImage: `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAAAAAACAgIBAQEAAAAAAAD///8AAAB30P5WAAAACHRSTlMA/////////wD7wS0aAAAAJ0lEQVQ4y2NgQAX8DIywAhM0wQhWYAImqIIrmKAKA2YCJqjCq4ERFgBPDw09/jLg2QAAAABJRU5ErkJggg==")`,
                backgroundRepeat: 'repeat',
            }}
        />
    );
};
