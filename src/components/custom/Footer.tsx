export default function Footer() {
  return (
    <footer className="bg-black text-white w-full py-4 mt-auto">
      <div className="container mx-auto px-4 text-center">
        &copy; {new Date().getFullYear()} Travlo. All rights reserved.
      </div>
    </footer>
  );
}
