import React, { createContext, useState, useContext } from 'react';

const BreadCrumbContext = createContext();

export function BreadCrumbProvider({ children }) {
    const [breadcrumb, setBreadCrumb] = useState([]);

    return (
        <BreadCrumbContext.Provider value={{ breadcrumb, setBreadCrumb }}>
            {children}
        </BreadCrumbContext.Provider>
    )
}

export const useBreadCrumb = () => useContext(BreadCrumbContext);

