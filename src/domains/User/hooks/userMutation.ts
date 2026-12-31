import { mutationOptions } from '@tanstack/react-query';
import { authQuery } from '@/domains/Auth/hooks/authQuery';
import { userKeys } from '@/domains/User/hooks/userQuery';
import {
  postPasswordReset,
  postUser,
  postUserLock,
  postUserUnlock,
  updateUser,
} from '@/domains/User/remotes/users';

export const userMutation = {
  create: () =>
    mutationOptions({
      mutationFn: postUser,
      onSuccess: (_user, _params, _result, { client }) =>
        client.invalidateQueries({ queryKey: userKeys.list() }),
    }),
  // 수정·잠금·해제는 목록과 상세 모두 바뀌어 사용자 캐시 전체 무효화
  update: () =>
    mutationOptions({
      mutationFn: updateUser,
      onSuccess: (user, _params, _result, { client }) => {
        client.setQueryData(authQuery.me().queryKey, (me) =>
          me?.id === user.id ? { ...me, name: user.name } : me,
        );
        return client.invalidateQueries({ queryKey: userKeys.all });
      },
    }),
  lock: () =>
    mutationOptions({
      mutationFn: postUserLock,
      onSuccess: (_user, _params, _result, { client }) =>
        client.invalidateQueries({ queryKey: userKeys.all }),
    }),
  unlock: () =>
    mutationOptions({
      mutationFn: postUserUnlock,
      onSuccess: (_user, _params, _result, { client }) =>
        client.invalidateQueries({ queryKey: userKeys.all }),
    }),
  resetPassword: () =>
    mutationOptions({
      mutationFn: postPasswordReset,
      onSuccess: (_user, params, _result, { client }) =>
        client.invalidateQueries({ queryKey: userKeys.detail(params.id) }),
    }),
};
