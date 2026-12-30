import type { ReactNode } from "react";

type WrapperProps = {
    children: ReactNode;
};

function Wrapper({ children }: WrapperProps) {
    return (
        <div>
            {children}
        </div>
    );
}

export default Wrapper;