import { company } from "@/src/content/company";

/** Always visible: this is a portfolio demo, not the company's site. */
export function DemoBanner() {
  return (
    <p className="bg-brand-deep px-4 py-2 text-center text-sm text-paper">
      {company.demo.notice}. Neu aufgebaut von{" "}
      <a className="underline underline-offset-2" href={company.demo.authorUrl}>
        {company.demo.author}
      </a>
      .
    </p>
  );
}
