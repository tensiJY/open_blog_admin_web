import toast from 'react-hot-toast';
/**
 * type 1:info, 2:error
 * @param {*} type
 * @param {*} msg
 */
export const Notify = (type, msg) => {
    type === 1 ? toast.success(msg) : toast.error(msg);
};

export const MSG = {
    SAVE: '저장에 성공하였습니다',
    UPDATE: '수정에 성공하였습니다',
};
