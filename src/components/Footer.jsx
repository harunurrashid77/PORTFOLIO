function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-6 mt-auto">
      <div className="max-w-7xl mx-auto text-center">
        <p>
          © {new Date().getFullYear()} Harun Rashid.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;