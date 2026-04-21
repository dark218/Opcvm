'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const Header = () => {
	const pathname = usePathname();
	const router = useRouter();
	const [menuOpen, setMenuOpen] = useState(false);
	const [openDropdown, setOpenDropdown] = useState<string | null>(null);

	const navItems = [
		{ label: 'Fonds', href: '/Opcvm/recherche', match: '/Opcvm' },
		{
			label: 'Sociétés de gestion',
			href: '/Fundmanager/recherche',
			match: '/Fundmanager',
		},
		{ label: 'Pays', href: '/pays', match: '/pays' },
		{
			label: 'Services',
			match: '/Service',
			dropdown: [
				{
					label: 'Questionnaire cours',
					href: '/questionnaire/questionnaire/pre/question1',
				},
				{
					label: 'Profil investisseur (MIFID)',
					href: '/questionnaire/questionnaire/question1',
				},
				{ label: 'KYC', href: '#' },
			],
		},
		{
			label: 'Outils',
			match: '/Outils',
			dropdown: [
				{ label: 'Comparaison', href: '/Outils/comparaison' },
				{ label: 'Sélection OPCVM', href: '/Outils/recherche' },
				{ label: 'Robot Advisor', href: '/Outils/robot' },
				{ label: 'Profil investisseurs', href: '/Outils/profil' },
				{ label: 'Éducation financière', href: '/Outils/education' },
			],
		},
		{ label: 'Actualités', href: '/actualite', match: '/actualite' },
	];

	const isActive = (match: string) => pathname?.includes(match);

	return (
		<header className="bg-white border-b border-gray-100 sticky top-0 z-50">
			<div className="max-w-9xl mx-auto px-6 h-16 flex items-center justify-between">
				{/* Logo */}
				<Link href="/accueil" className="flex items-center gap-2">
					<div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
						<span className="text-white font-bold text-lg">F</span>
					</div>
					<span className="text-gray-900 font-semibold text-lg tracking-tight">
						Fundafrique
					</span>
				</Link>

				{/* Navigation Desktop */}
				<nav className="hidden lg:flex items-center gap-1">
					{navItems.map(item => (
						<div
							key={item.label}
							className="relative"
							onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
							onMouseLeave={() => setOpenDropdown(null)}
						>
							{item.dropdown ? (
								<>
									<button
										className={`px-4 py-2 text-lg font-medium transition-colors flex items-center gap-1 ${
											isActive(item.match)
												? 'text-indigo-600'
												: 'text-gray-600 hover:text-gray-900'
										}`}
									>
										{item.label}
										<span className="text-gray-400">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="16"
												height="16"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												stroke-width="2"
												stroke-linecap="round"
												stroke-linejoin="round"
												className="lucide lucide-chevron-down size-4"
											>
												<path d="m6 9 6 6 6-6" />
											</svg>
										</span>
									</button>
									{openDropdown === item.label && (
										<div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-100 py-2 min-w-[200px]">
											{item.dropdown.map(subItem => (
												<Link
													key={subItem.label}
													href={subItem.href}
													className="block px-4 py-2 text-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900"
												>
													{subItem.label}
												</Link>
											))}
										</div>
									)}
								</>
							) : (
								<Link
									href={item.href!}
									className={`px-4 py-2 text-lg font-medium transition-colors ${
										isActive(item.match)
											? 'text-indigo-600'
											: 'text-gray-600 hover:text-gray-900'
									}`}
								>
									{item.label}
								</Link>
							)}
						</div>
					))}
				</nav>

				{/* Actions */}
				<div className="flex items-center gap-4">
					<Link
						href="/panel/societegestionpanel/login"
						className="hidden sm:block text-lg font-medium text-gray-600 hover:text-gray-900 transition-colors"
					>
						Connexion
					</Link>
					<Link
						href="/contact"
						className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-lg font-medium transition-colors hidden sm:block"
					>
						Contact
					</Link>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setMenuOpen(!menuOpen)}
						className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
					>
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							{menuOpen ? (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>
				</div>
			</div>

			{/* Mobile Menu */}
			{menuOpen && (
				<div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4">
					<nav className="flex flex-col gap-2">
						{navItems.map(item => (
							<div key={item.label}>
								{item.dropdown ? (
									<div className="py-2">
										<span className="text-lg font-medium text-gray-900">
											{item.label}
										</span>
										<div className="mt-2 pl-4 flex flex-col gap-1">
											{item.dropdown.map(subItem => (
												<Link
													key={subItem.label}
													href={subItem.href}
													className="text-lg text-gray-600 hover:text-gray-900 py-1"
													onClick={() => setMenuOpen(false)}
												>
													{subItem.label}
												</Link>
											))}
										</div>
									</div>
								) : (
									<Link
										href={item.href!}
										className={`block py-2 text-lg font-medium ${
											isActive(item.match)
												? 'text-indigo-600'
												: 'text-gray-600 hover:text-gray-900'
										}`}
										onClick={() => setMenuOpen(false)}
									>
										{item.label}
									</Link>
								)}
							</div>
						))}
						<Link
							href="/panel/societegestionpanel/login"
							className="block py-2 text-lg font-medium text-gray-600 hover:text-gray-900"
							onClick={() => setMenuOpen(false)}
						>
							Connexion
						</Link>
					</nav>
				</div>
			)}
		</header>
	);
};

export default Header;
