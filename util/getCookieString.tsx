import { cookies } from 'next/headers'


const getCookieString = async () => (await cookies()).getAll().map(({ name, value }) => `${name}=${value}`).join(";")

export default getCookieString