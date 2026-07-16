import { Routes } from '@angular/router';
import { HomeComponents } from './home-components/home-components';
import { AdvisoryComponents } from './Services/Advisory/advisory-components/advisory-components';
import { AuditAssuranceComponents } from './Services/Audit-Assurance/audit-assurance-components/audit-assurance-components';
import { GSTComponents } from './Services/GST-Service/gst-components/gst-components';
import { IncomeTaxComponents } from './Services/IncomeTax-Service/income-tax-components/income-tax-components';
import { ContactUsComponents } from './contact-us-components/contact-us-components';
import { AboutUsComponents } from './about-us-components/about-us-components';
import { LitigationeComponents } from './Services/Litigation/litigatione-components/litigatione-components';

export const routes: Routes = [
    { path: '', redirectTo: 'Home', pathMatch: 'full' },

    {path: 'Home', component: HomeComponents},
    {path: 'Service/Consultancy-and-advisory', component: AdvisoryComponents},
    {path: 'Service/Audit-Assurance', component: AuditAssuranceComponents},
    {path: 'Service/GST-services', component: GSTComponents},
    {path: 'Service/Income-Tax', component: IncomeTaxComponents},
    {path: 'Contact-Us', component: ContactUsComponents},
    {path: 'About-Us', component: AboutUsComponents},
    {path: 'Service/Litigation', component: LitigationeComponents},

    { path: '**', redirectTo: 'Home' }
];
