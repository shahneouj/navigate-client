"use client";

const SubmitButton = ({ isLoading }) => {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full rounded-lg bg-primary py-3 text-primary-content font-medium
                 hover:bg-neutral-800 hover:text-white transition disabled:opacity-60"
    >
      {isLoading ? "Sending..." : "Send Message"}
    </button>
  );
};

export default SubmitButton;
