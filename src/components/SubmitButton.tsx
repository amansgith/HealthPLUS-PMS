import React from 'react'
import { Button } from './ui/button';
import Image from 'next/image';


interface buttonProps{
    isLoading?: boolean;
    children: React.ReactNode;
}

const SubmitButton = ({isLoading, children}: buttonProps) => {
  return (
    <Button type='submit' disabled={isLoading} className={'shad-primary-btn w-full'}>
        {isLoading ? (
                <div className='flex items-center gap-4'>
                    <Image
                        src="/assets/icons/loader.svg"
                        height={20}
                        width={20}
                        alt="Loading"
                    />
                </div>
            ): children
        }
    </Button>
  )
}

export default SubmitButton