import { useState } from "react";
import { Link, NavLink } from "react-router";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigationLinks = [
        { name: "Home", path: "/" },
        { name: "Browse Items", path: "/items" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Admin", path: "/admin" }
    ];

    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <header className="bg-white shadow-sm">
            <nav
                className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
                aria-label="Main navigation"
            >
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="flex items-center gap-2"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
                        F
                    </span>

                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        FindIt <span className="text-blue-600">AI</span>
                    </span>
                </Link>

                <div className="hidden items-center gap-7 md:flex">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors ${
                                    isActive
                                        ? "text-blue-600"
                                        : "text-slate-600 hover:text-blue-600"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <NavLink
                        to="/login"
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                        Login
                    </NavLink>

                    <NavLink
                        to="/register"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                        Register
                    </NavLink>

                    <NavLink
                        to="/report"
                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                    >
                        Report Item
                    </NavLink>
                </div>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen((previous) => !previous)}
                    className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                >
                    {isMenuOpen ? (
                        <span className="text-2xl leading-none">&times;</span>
                    ) : (
                        <span className="text-2xl leading-none">&#9776;</span>
                    )}
                </button>
            </nav>

            {isMenuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-slate-100 px-4 py-4 md:hidden"
                >
                    <div className="flex flex-col gap-2">
                        {navigationLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                                        isActive
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-slate-700 hover:bg-slate-50"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <hr className="my-2 border-slate-200" />

                        <NavLink
                            to="/login"
                            onClick={closeMenu}
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                            Login
                        </NavLink>

                        <NavLink
                            to="/register"
                            onClick={closeMenu}
                            className="rounded-lg bg-blue-600 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            Create Account
                        </NavLink>

                        <NavLink
                            to="/report"
                            onClick={closeMenu}
                            className="rounded-lg bg-slate-900 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-slate-700"
                        >
                            Report an Item
                        </NavLink>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;