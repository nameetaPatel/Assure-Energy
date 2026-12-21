import { DM_Sans, Fira_Sans, Open_Sans, Poppins, Roboto } from 'next/font/google';

// Same fonts as the reference design, loaded and self-hosted by Next.js.
export const fira = Fira_Sans({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--f-fira', display: 'swap' });
export const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--f-open', display: 'swap' });
export const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--f-poppins', display: 'swap' });
export const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--f-roboto', display: 'swap' });
export const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-dm', display: 'swap' });

export const fontVars = [fira.variable, openSans.variable, poppins.variable, roboto.variable, dmSans.variable].join(' ');
