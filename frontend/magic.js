// Shim de compatibilité après suppression de Magic Link.
// Les anciens fichiers qui font `magic.user.logout()` ou lisent ce module continuent
// de fonctionner mais appellent désormais notre propre endpoint /api/auth/logout.
// À migrer progressivement vers `authService` puis supprimer ce fichier.

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

const clearLocal = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        localStorage.removeItem('userRole');
    }
};

async function apiLogout() {
    try {
        await fetch(`${API_URL}/api/auth/logout`, {
            method: 'POST',
            credentials: 'include',
        });
    } catch (_) {
        /* ignore */
    }
    clearLocal();
}

export const magic = {
    auth: {
        loginWithMagicLink: async () => {
            throw new Error('Magic Link est désactivé. Utilisez /auth/login.');
        },
        loginWithCredential: async () => {
            throw new Error('Magic Link est désactivé. Utilisez /auth/login.');
        },
    },
    user: {
        logout: () => ({ then: (cb) => apiLogout().then(cb) }),
        getMetadata: async () => ({}),
        isLoggedIn: async () => false,
    },
};
