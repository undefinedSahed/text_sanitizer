import Checker from "@/components/checker";

export default function Home() {
  return (
    <main>
      <h1 className="text-4xl text-center mx-auto max-w-2xl font-bold pt-12">
        Welcome to SAA Text Sanitizer
      </h1>
      <Checker />
    </main>
  );
}
