import type { BlogPost } from './types';
import oneParameterCoinAi from './posts/one-parameter-coin-ai.ts';
import howTheCatSees from './posts/how-the-cat-sees.ts';
import sixParameterDice from './posts/six-parameter-dice.ts';
import tavla1600Parameters from './posts/tavla-1600-parameters.ts';
import okey257Parameters from './posts/okey-257-parameters.ts';
import whyTurboFoolsTheCat from './posts/why-turbo-fools-the-cat.ts';
import tinyModelsInYourBrowser from './posts/tiny-models-in-your-browser.ts';
import doParametersMatter from './posts/do-parameters-matter.ts';

export const POSTS: BlogPost[] = [
	oneParameterCoinAi,
	howTheCatSees,
	sixParameterDice,
	tavla1600Parameters,
	okey257Parameters,
	whyTurboFoolsTheCat,
	tinyModelsInYourBrowser,
	doParametersMatter
].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
