import { mutationOptions } from '@tanstack/react-query';
import { userKeys } from '@/domains/User/hooks/userQuery';
import { postUser } from '@/domains/User/remotes/users';

export const userMutation = {
  create: () =>
    mutationOptions({
      mutationFn: postUser,
      onSuccess: (_user, _params, _result, { client }) =>
        client.invalidateQueries({ queryKey: userKeys.list() }),
    }),
};
