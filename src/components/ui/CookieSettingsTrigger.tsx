"use client";

type Props = {
  label: string;
};

export default function CookieSettingsTrigger({ label }: Props) {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("lumai-open-cookie-settings"));
    }
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className="text-sm text-stone-400 hover:text-white transition-colors text-left"
    >
      {label}
    </button>
  );
}
