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

export async function checkLoginStatus(): Promise<boolean> {
	const user = await getCurrentUser();
	return user?.isLoggedIn === true;
}