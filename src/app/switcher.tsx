"use client"
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "../i18n/navigation";

export default function Swithcer()
{
    const router = useRouter()
    const path = usePathname()
    const locale = useLocale()
    const handleChange = (event:any) =>
        {
            router.push(path,{locale:event.target.value})
        }
    
    return <div>
        <select value={locale}  onChange={handleChange}>
            <option value="en">En</option>
            <option value="ru">Ru</option>
            <option value="tj">Tj</option>
        </select>
    </div>
}