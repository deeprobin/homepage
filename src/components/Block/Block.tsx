import { Link } from "@kobalte/core/link";
import "./style.scss";
import { ArrowRightIcon } from "lucide-solid";
import { type JSX, Show, splitProps } from "solid-js";

export interface BlockProps extends JSX.HTMLAttributes<HTMLElement> {
  comment?: string;
  title?: string;
  children?: JSX.Element | JSX.Element[] | string;
  rightContainer?: JSX.Element | JSX.Element[] | string;
  button?: string;
  href: string;
  rtl?: boolean;
  /** Opens the link in a new tab. */
  external?: boolean;
}

export const Block = (props: BlockProps) => {
  const [localProps, otherProps] = splitProps(props, [
    "href",
    "children",
    "button",
    "class",
    "comment",
    "title",
    "external",
    "rightContainer",
    "rtl",
  ]);

  const blockContents = (
    <div class="block-contents">
      <div>
        <div class="block-comment">{localProps.comment}</div>
        <h2 class="block-title">{localProps.title}</h2>
        <div class="block-children">{localProps.children}</div>
      </div>
      <Link
        class="block-button"
        href={localProps.href}
        title={localProps.button ?? ""}
        target={localProps.external ? "_blank" : undefined}
        rel={localProps.external ? "noopener" : undefined}
      >
        <div>{localProps.button}</div>
        <ArrowRightIcon size={20} />
      </Link>
    </div>
  );

  const imageContainer = <div class="block-image-container">{localProps.rightContainer}</div>;

  return (
    <section class={`block${localProps.class ? ` ${localProps.class}` : ""}`} {...otherProps}>
      <Show
        when={localProps.rtl}
        fallback={
          <>
            {blockContents}
            {imageContainer}
          </>
        }
      >
        {imageContainer}
        {blockContents}
      </Show>
    </section>
  );
};
