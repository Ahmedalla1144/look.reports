import {
    forwardRef,
    InputHTMLAttributes,
    useImperativeHandle,
    useRef,
} from "react";

export default forwardRef(function SelectInput(
    {
        className = "",
        children,
        ...props
    }: InputHTMLAttributes<HTMLSelectElement> & { isFocused?: boolean },
    ref
) {
    const localRef = useRef<HTMLSelectElement>(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    return (
        <select
            {...props}
            className={
                "mt-1 block w-full bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-300 border-gray-600 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-300 " +
                className
            }
            ref={localRef}
        >
            {children}
        </select>
    );
});
