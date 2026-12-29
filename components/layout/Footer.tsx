import { site } from "@/lib/data";
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row gap-4 justify-between text-sm text-mute">
        <div>
          <p className="text-paper font-medium">{site.name}</p>
          <p>{site.title}</p>
          <p className="mt-3">Built with curiosity, Linux, cloud infrastructure, and a lot of debugging.</p>
        </div>
        <p className="flex gap-4 sm:self-end">
          <a className="hover:text-paper" href={site.github}>GitHub</a>
          <a className="hover:text-paper" href={site.linkedin}>LinkedIn</a>
          <a className="hover:text-paper" href={`mailto:${site.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}
