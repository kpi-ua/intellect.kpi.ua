import React from 'react';
import SectionTitle from '@/components/common/SectionTitle';
import { Lecturer } from '@/types/intellect';
import { ContactValue } from './utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { CircleQuestionMark } from 'lucide-react';
import { useTranslations } from 'next-intl';

type Props = {
    teacherInfo: Lecturer;
};

const ProfileInfoRow = ({ title, children }: { title: string; children: React.ReactNode }) =>
    children ? (
        <div className="flex flex-col mt-4 xs:flex-row">
            <span className="block text-neutral-500 basis-1/4">{title}: </span>
            <span className="basis-3/4">{children}</span>
        </div>
    ) : null;

export const ProfileDetails: React.FC<Props> = ({ teacherInfo }) => {
    const t = useTranslations('profile');

    return (
        <div>
            <SectionTitle className="mt-6 uppercase text-primary">{t('general_info')}</SectionTitle>
            <div>
                <ProfileInfoRow title={t('scientific_interests')}>{teacherInfo.scientificInterest}</ProfileInfoRow>
                <ProfileInfoRow title={t('academic_status_label')}>
                    {t(`academic_title.${teacherInfo.academicTitle ?? 'None'}`)}
                </ProfileInfoRow>
                <ProfileInfoRow title={t('academic_degree_label')}>
                    {t(`academic_degree.${teacherInfo.academicDegree ?? 'None'}`)}
                </ProfileInfoRow>
            </div>
            <SectionTitle className="flex gap-1 items-center mt-8 text-primary">
                <p className="uppercase">{t('contacts_title')}</p>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <CircleQuestionMark width={14} />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('contacts_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
            </SectionTitle>
            {(teacherInfo.contactRecords || []).map((record, idx) => (
                <div className="flex flex-col mt-4 xs:flex-row" key={idx}>
                    <span className="block text-neutral-500 basis-1/4">{t(`contact_type.${record.type}`)}: </span>
                    <span className="basis-3/4 profile-links">
                        <ContactValue record={record} />
                    </span>
                </div>
            ))}
        </div>
    );
};
