import { Link } from "@tanstack/react-router";
import type { BlogPerson } from "@/content/blog";

/** Author portrait or, when none is approved, the author's own initials. Never a placeholder likeness. */
export function BlogAuthorAvatar({ author, size }: { author: BlogPerson; size: "sm" | "lg" }) {
  const box = size === "lg" ? "size-20 sm:size-24" : "size-10";
  const px = size === "lg" ? 96 : 40;
  if (author.avatarUrl) {
    return (
      <img
        src={author.avatarUrl}
        alt={size === "lg" ? author.name : ""}
        width={px}
        height={px}
        loading={size === "lg" ? "lazy" : undefined}
        className={`${box} shrink-0 rounded-full border border-border bg-card ${author.kind === "team" ? "object-contain p-1" : "object-cover"}`}
      />
    );
  }
  const initials = author.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  return (
    <span aria-hidden className={`${box} flex shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-display font-bold text-primary`}>
      {initials}
    </span>
  );
}

/** "About the author" box under an article. Renders only when an approved biography exists. */
export function BlogAuthorBio({ author }: { author: BlogPerson }) {
  if (!author.bio) return null;
  const team = author.kind === "team";
  return (
    <section aria-labelledby="author-bio-heading" className="mt-12 rounded-xl border border-border bg-ivory p-5 sm:p-7">
      <h2 id="author-bio-heading" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {team ? "About the editorial team" : "About the author"}
      </h2>
      <div className="mt-4 flex flex-col gap-5 sm:flex-row">
        <BlogAuthorAvatar author={author} size="lg" />
        <div className="min-w-0">
          <p className="text-xl font-bold text-primary">
            {author.profileUrl ? (
              <Link to={author.profileUrl} className="underline-offset-4 hover:underline">{author.name}</Link>
            ) : (
              author.name
            )}
          </p>
          {author.role && !team ? <p className="mt-1 font-semibold text-ink/85">{author.role}</p> : null}
          {author.credential ? <p className="mt-1 text-sm text-muted-foreground">{author.credential}</p> : null}
          <p className="mt-3 text-base leading-relaxed text-ink/85">{author.bio}</p>
          {author.profileUrl ? (
            <Link to={author.profileUrl} className="mt-3 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline">
              {team ? "About Rank Sarthi" : "View full academic profile"}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
