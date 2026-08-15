<?php
/**
 * Darshan Ingalagi — Digital System Configuration
 *
 * Single source for environment-level settings. No secrets committed here.
 * On Serverbyt shared hosting, override values via config.local.php outside
 * the webroot, or via environment variables in the hosting control panel.
 */

declare(strict_types=1);

return [
    'site' => [
        'name'         => 'Darshan Ingalagi',
        'handle'       => 'DARSHAN',
        'url'          => 'https://adhisuit.com/',
        'tagline'      => 'Implementation Engineer · Full-Stack · AI/ML · DevOps',
        'description'  => 'Portfolio of Darshan Ingalagi — BCA 2026 graduate, Implementation Engineer with hands-on experience in application development, Python, REST APIs, databases, Docker, CI/CD, and technical troubleshooting.',
        'author'       => 'Darshan Ingalagi',
        'locale'       => 'en_IN',
        'location'     => 'Bengaluru, Karnataka, India',
        'phone'        => '+91-6362329134',
    ],

    'mail' => [
        'to'      => getenv('CONTACT_MAIL_TO')   ?: 'hello@adhisuit.com',
        'from'    => getenv('CONTACT_MAIL_FROM') ?: 'hello@adhisuit.com',
        'subject' => 'New transmission // DARSHAN // SYSTEM',
    ],

    'social' => [
        'github'   => getenv('SOCIAL_GITHUB')   ?: 'darshaningalagi',
        'linkedin' => getenv('SOCIAL_LINKEDIN') ?: 'darshan-ingalagi',
        'email'    => getenv('CONTACT_MAIL_TO') ?: 'hello@adhisuit.com',
        'phone'    => getenv('CONTACT_PHONE')   ?: '+91-6362329134',
    ],

    'security' => [
        'rate_limit_per_minute' => 5,
        'honeypot_field'        => 'company_website',
        'min_message_length'    => 8,
        'max_message_length'    => 4000,
    ],
];