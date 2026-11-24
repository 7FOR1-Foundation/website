import * as migration_20261111_171322_initial from './20261111_171322_initial';
import * as migration_20261111_181203_initiative_sort_default from './20261111_181203_initiative_sort_default';
import * as migration_20261111_181939_form_links from './20261111_181939_form_links';
import * as migration_20261112_092213_media_watermark from './20261112_092213_media_watermark';
import * as migration_20261112_105108_blob_storage_fields from './20261112_105108_blob_storage_fields';
import * as migration_20261112_151706_sister_initiative_page from './20261112_151706_sister_initiative_page';
import * as migration_20261116_130950_about_page from './20261116_130950_about_page';
import * as migration_20261116_133828_value_icons from './20261116_133828_value_icons';
import * as migration_20261117_151614_legal_status from './20261117_151614_legal_status';
import * as migration_20261117_174839_blog_authors from './20261117_174839_blog_authors';
import * as migration_20261117_191957_newsletter_double_opt_in from './20261117_191957_newsletter_double_opt_in';
import * as migration_20261117_193743_privacy_page from './20261117_193743_privacy_page';
import * as migration_20261118_084250_about_philosophy_approach_partners from './20261118_084250_about_philosophy_approach_partners';
import * as migration_20261118_093542_forms_and_donate_page from './20261118_093542_forms_and_donate_page';
import * as migration_20261118_100120_volunteer_count from './20261118_100120_volunteer_count';
import * as migration_20261118_100524_ala_next_button from './20261118_100524_ala_next_button';
import * as migration_20261118_101541_project_details from './20261118_101541_project_details';
import * as migration_20261119_171548_about_why_now from './20261119_171548_about_why_now';
import * as migration_20261119_173821_ala_looking_ahead from './20261119_173821_ala_looking_ahead';
import * as migration_20261120_125644_contact_invite_reason from './20261120_125644_contact_invite_reason';
import * as migration_20261124_132210_post_video_link from './20261124_132210_post_video_link';

export const migrations = [
  {
    up: migration_20261111_171322_initial.up,
    down: migration_20261111_171322_initial.down,
    name: '20261111_171322_initial',
  },
  {
    up: migration_20261111_181203_initiative_sort_default.up,
    down: migration_20261111_181203_initiative_sort_default.down,
    name: '20261111_181203_initiative_sort_default',
  },
  {
    up: migration_20261111_181939_form_links.up,
    down: migration_20261111_181939_form_links.down,
    name: '20261111_181939_form_links',
  },
  {
    up: migration_20261112_092213_media_watermark.up,
    down: migration_20261112_092213_media_watermark.down,
    name: '20261112_092213_media_watermark',
  },
  {
    up: migration_20261112_105108_blob_storage_fields.up,
    down: migration_20261112_105108_blob_storage_fields.down,
    name: '20261112_105108_blob_storage_fields',
  },
  {
    up: migration_20261112_151706_sister_initiative_page.up,
    down: migration_20261112_151706_sister_initiative_page.down,
    name: '20261112_151706_sister_initiative_page',
  },
  {
    up: migration_20261116_130950_about_page.up,
    down: migration_20261116_130950_about_page.down,
    name: '20261116_130950_about_page',
  },
  {
    up: migration_20261116_133828_value_icons.up,
    down: migration_20261116_133828_value_icons.down,
    name: '20261116_133828_value_icons',
  },
  {
    up: migration_20261117_151614_legal_status.up,
    down: migration_20261117_151614_legal_status.down,
    name: '20261117_151614_legal_status',
  },
  {
    up: migration_20261117_174839_blog_authors.up,
    down: migration_20261117_174839_blog_authors.down,
    name: '20261117_174839_blog_authors',
  },
  {
    up: migration_20261117_191957_newsletter_double_opt_in.up,
    down: migration_20261117_191957_newsletter_double_opt_in.down,
    name: '20261117_191957_newsletter_double_opt_in',
  },
  {
    up: migration_20261117_193743_privacy_page.up,
    down: migration_20261117_193743_privacy_page.down,
    name: '20261117_193743_privacy_page',
  },
  {
    up: migration_20261118_084250_about_philosophy_approach_partners.up,
    down: migration_20261118_084250_about_philosophy_approach_partners.down,
    name: '20261118_084250_about_philosophy_approach_partners',
  },
  {
    up: migration_20261118_093542_forms_and_donate_page.up,
    down: migration_20261118_093542_forms_and_donate_page.down,
    name: '20261118_093542_forms_and_donate_page',
  },
  {
    up: migration_20261118_100120_volunteer_count.up,
    down: migration_20261118_100120_volunteer_count.down,
    name: '20261118_100120_volunteer_count',
  },
  {
    up: migration_20261118_100524_ala_next_button.up,
    down: migration_20261118_100524_ala_next_button.down,
    name: '20261118_100524_ala_next_button',
  },
  {
    up: migration_20261118_101541_project_details.up,
    down: migration_20261118_101541_project_details.down,
    name: '20261118_101541_project_details',
  },
  {
    up: migration_20261119_171548_about_why_now.up,
    down: migration_20261119_171548_about_why_now.down,
    name: '20261119_171548_about_why_now',
  },
  {
    up: migration_20261119_173821_ala_looking_ahead.up,
    down: migration_20261119_173821_ala_looking_ahead.down,
    name: '20261119_173821_ala_looking_ahead',
  },
  {
    up: migration_20261120_125644_contact_invite_reason.up,
    down: migration_20261120_125644_contact_invite_reason.down,
    name: '20261120_125644_contact_invite_reason',
  },
  {
    up: migration_20261124_132210_post_video_link.up,
    down: migration_20261124_132210_post_video_link.down,
    name: '20261124_132210_post_video_link'
  },
];
