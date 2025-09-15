import { context, reddit } from '@devvit/web/server';

export const createPost = async () => {
  const { subredditName } = context;
  if (!subredditName) {
    throw new Error('subredditName is required for post creation');
  }

  const postTitle = "Community Canvas: Let's Paint a Magic Snoo Together!";

  return await reddit.submitCustomPost({
    splash: {
      appDisplayName: 'magic-snoo',
    },
    subredditName: subredditName,
    title: postTitle,
  });
};
