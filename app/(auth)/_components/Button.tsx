import { MouseEventHandler } from "react";

export default function Button({
  title = "Button",
  disable = false,
  onClick = undefined,
}: {
  title: string;
  disable?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disable}

      className="
            transition-all duration-100 ease-out
            text-foreground bg-secondary text-xl px-8 py-4 
            tracking-tight rounded-lg
            focus:outline-none
            not-disabled:bg-primary
            "
    >
      {title}
    </button>
  );
}
