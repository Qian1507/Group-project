export type AuthUser = {
	user?: string;
	role?: string;
	isLoggedIn: boolean;
};

export async function getCurrentUser(): Promise<AuthUser | null> {
	try {
		const response = await fetch("/api/me", {
			method: "GET",
			credentials: "include",
		});

		if (!response.ok) {
			return null;
		}

		return await response.json();
	} catch {
		return null;
	}
}

export async function checkLoginStatus(): Promise<{
	isLoggedIn: boolean;
	role?: string;
}> {
	const user = await getCurrentUser();

	return {
		isLoggedIn: user?.isLoggedIn === true,
		role: user?.role,
	};
}