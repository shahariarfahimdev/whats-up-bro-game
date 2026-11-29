export declare const names: { from: string; to: string };
export declare const welcome: { title: string; intro: string; playButton: string; signature: string };
export interface GiftLevel {
  label: string; theme: string; question: string; choices: string[];
  correctIndex: number; correctReaction: string; missedReaction: string;
}
export declare const levels: GiftLevel[];
export declare const ui: {
  nextLevel: string; finalNext: string; giftReadyTitle: string; giftReadySubtitle: string;
  openGift: string; playAgain: string; bonusStarLabel: string;
};
export declare const letter: { greeting: string; paragraphs: string[]; signoff: string };
export declare const bonus: { title: string; message: string };
