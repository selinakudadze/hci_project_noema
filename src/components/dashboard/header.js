import { FireIcon } from "@heroicons/react/24/solid";
import { useContext } from 'react';
import { MathContext } from '../../context/mathContext';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useBreadCrumb } from '../../context/breadcrumbs';


export default function Header() {
    const { users, loggedInUser } = useContext(MathContext);

    const { breadcrumb } = useBreadCrumb()
    const isLoggedIn = loggedInUser && loggedInUser.username;
    const streak = () => {
        for (let i = 0; i < users.length; i++) {
            if (users[i]['username'] === loggedInUser['username']) {
                return users[i]['streak']
            }
        }
    }
    return (
        <div className="flex fixed top-0 h-screen gap-50">
            <div className="fixed left-48 p-5">
                {/* <span className="font-medium">Router location</span> */}

                <Breadcrumbs aria-label="breadcrumb">

                    {breadcrumb.map((item, key) => {
                        return (
                            <div>
                                {item.href ? (

                                    <Link key={key} href={item.href} sx={{ color: '#f97316', textDecoration: 'none' }} >
                                        {item.label}

                                    </Link>
                                ) : (
                                    <Typography key={key} className="text-orange-500">
                                        {item.label}
                                    </Typography>
                                )}
                            </div>
                        )
                    })}
                </Breadcrumbs>
            </div>
            <div className="flex justify-center fixed right-0  gap-1 p-5 ">
                <FireIcon className="h-8 w-8" />
                {isLoggedIn ? <span className="font-medium p-1">{streak()}</span> : <span></span>}


            </div>

        </div>

    )
}