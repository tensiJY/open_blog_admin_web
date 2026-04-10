'use client';
import { useAppDispatch } from '@/stores/hook';
import { signIn } from '@/stores/slices/authsSlice';
import { Button } from '@mui/material';

import React, { useCallback, useState, useEffect } from 'react';

const SignInform = () => {
    const dispatch = useAppDispatch();

    const [formInput, setFormInput] = useState({
        id: '',
        password: '',
    });

    const onFormInputChangeHandler = useCallback(
        (e) => {
            const { name, value } = e.target;

            setFormInput({
                ...formInput,
                [name]: value,
            });
        },
        [formInput]
    );

    const onSignInHandler = useCallback(() => {
        dispatch(
            signIn({
                ...formInput,
            })
        );
    }, [dispatch, formInput]);

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                {/* <img
                    className="mx-auto h-10 w-auto"
                    src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600"
                    alt="Your Company"
                /> */}
                <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white-900">
                    mysoft admin blog
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <div className="space-y-6">
                    <div>
                        <label
                            htmlFor="username"
                            className="block text-sm font-medium leading-6 text-white-900"
                        >
                            Login id
                        </label>
                        <div className="mt-2">
                            <input
                                id="id"
                                name="id"
                                type="text"
                                required
                                className="block w-full rounded-md border-0 py-1.5 text-white-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                onChange={onFormInputChangeHandler}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium leading-6 text-white-900"
                            >
                                Password
                            </label>
                            {/* <div className="text-sm">
                                <a
                                    href="#"
                                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                                >
                                    Forgot password?
                                </a>
                            </div> */}
                        </div>
                        <div className="mt-2">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="block w-full rounded-md border-0 py-1.5 text-white-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                onChange={onFormInputChangeHandler}
                            />
                        </div>
                    </div>

                    <div className="pt-10">
                        <Button
                            className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={onSignInHandler}
                        >
                            Sign in
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(SignInform);
