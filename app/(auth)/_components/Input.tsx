import { ChangeEventHandler } from "react";

export default function Input({
  title = "title",
  type = "text",
  disable = false,
  onChange = undefined,
}: {
  title: string;
  type: string;
  disable: boolean;
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> | undefined;
}) {
  return (
    <div className="w-full relative">
      <input
        type={type}
        name={title}
        placeholder=" "
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="false"
        spellCheck={false}
        disabled={disable}

        onChange={onChange}

        className="
            transition-all duration-100 ease-out
            peer text-white w-full text-lg border-2 border-secondary
            tracking-tight rounded-lg 
            px-2 py-4 
            pl-4  
            focus:outline-none focus:border-primary"
      ></input>
      <span
        className="
            transition-all duration-100 ease-out
            peer-placeholder-shown:top-[25%]
            peer-not-placeholder-shown:top-[-25%]
            peer-focus:top-[-25%]
            peer-focus:text-primary
            text-secondary text-center px-1 tracking-tight text-xl text-md 
            bg-foreground absolute
            left-5"
      >
        {title}
      </span>
    </div>
  );
}
