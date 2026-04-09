import {getTranslations} from 'next-intl/server';
import Swithcer from '../switcher';
 
export default async function HomePage() {
  const t = await getTranslations('homePage');
  return <div>
    <Swithcer/>
    <h1>{t('name')}</h1>
    </div>
}