// Moving background for a hero section.
// - With `video`, plays a short, muted loop (e.g. made with Higgsfield), showing
//   the still `poster` first. People with "reduce motion" on only see the still.
// - Without `video`, shows a slowly drifting pattern.
// Put video files in /public/video/ and keep each under about 1.5 MB.

export function HeroMedia({ video, poster, tint = "rgba(20,40,32,0.55)" }: { video?: string; poster?: string; tint?: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {video ? (
        <>
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
          )}
          <video
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </>
      ) : (
        <div className="hero-pattern absolute -inset-[20%]" />
      )}
      <div className="absolute inset-0" style={{ background: tint }} />
    </div>
  );
}
