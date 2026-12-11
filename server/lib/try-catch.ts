interface Success<T> {
	success: true;
	data: T;
}

interface Failure<E = Error> {
	success: false;
	error: E;
}

type Result<T, E = Error> = Success<T> | Failure<E>;

export async function tryCatch<T, E = Error>(
	promise: Promise<T>,
): Promise<Result<T, E>> {
	try {
		const data = await promise;
		return { success: true, data };
	} catch (err) {
		return { success: false, error: err as E };
	}
}
