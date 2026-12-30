// Phosphor Icons (MIT), one line weight across the site. Only the icons used here are bundled.
/// <reference types="vite/client" />
import up from '@phosphor-icons/core/assets/regular/arrow-up-right.svg?raw';
import next from '@phosphor-icons/core/assets/regular/arrow-right.svg?raw';
import top from '@phosphor-icons/core/assets/regular/arrow-up.svg?raw';
import download from '@phosphor-icons/core/assets/regular/download-simple.svg?raw';
import copy from '@phosphor-icons/core/assets/regular/copy.svg?raw';
import close from '@phosphor-icons/core/assets/regular/x.svg?raw';
import check from '@phosphor-icons/core/assets/regular/check-circle.svg?raw';
import play from '@phosphor-icons/core/assets/regular/play.svg?raw';
import pause from '@phosphor-icons/core/assets/regular/pause.svg?raw';
import expand from '@phosphor-icons/core/assets/regular/arrows-out-simple.svg?raw';
import phone from '@phosphor-icons/core/assets/regular/phone.svg?raw';
import mail from '@phosphor-icons/core/assets/regular/envelope-simple.svg?raw';
import share from '@phosphor-icons/core/assets/regular/share-network.svg?raw';
import card from '@phosphor-icons/core/assets/regular/address-book.svg?raw';
import linkedin from '@phosphor-icons/core/assets/regular/linkedin-logo.svg?raw';
import github from '@phosphor-icons/core/assets/regular/github-logo.svg?raw';
import mic from '@phosphor-icons/core/assets/regular/microphone.svg?raw';
import bank from '@phosphor-icons/core/assets/regular/bank.svg?raw';
import file from '@phosphor-icons/core/assets/regular/file-text.svg?raw';
import robot from '@phosphor-icons/core/assets/regular/robot.svg?raw';
import plugs from '@phosphor-icons/core/assets/regular/plugs-connected.svg?raw';
import cloud from '@phosphor-icons/core/assets/regular/cloud-check.svg?raw';
import teach from '@phosphor-icons/core/assets/regular/chalkboard-teacher.svg?raw';
import degree from '@phosphor-icons/core/assets/regular/graduation-cap.svg?raw';
import money from '@phosphor-icons/core/assets/regular/currency-circle-dollar.svg?raw';
import headset from '@phosphor-icons/core/assets/regular/headset.svg?raw';
import drop from '@phosphor-icons/core/assets/regular/drop.svg?raw';
import sun from '@phosphor-icons/core/assets/regular/sun.svg?raw';
import moon from '@phosphor-icons/core/assets/regular/moon.svg?raw';
import code from '@phosphor-icons/core/assets/regular/code.svg?raw';
import work from '@phosphor-icons/core/assets/regular/briefcase.svg?raw';
import squares from '@phosphor-icons/core/assets/regular/squares-four.svg?raw';
import warning from '@phosphor-icons/core/assets/regular/warning-circle.svg?raw';
import wrong from '@phosphor-icons/core/assets/regular/x-circle.svg?raw';
import skip from '@phosphor-icons/core/assets/regular/minus-circle.svg?raw';
import upload from '@phosphor-icons/core/assets/regular/upload-simple.svg?raw';

const icons = { up, next, top, download, copy, close, check, play, pause, expand, phone, mail, share, card, linkedin, github, mic, bank, file, robot, plugs, cloud, teach, degree, money, headset, drop, code, work, squares, warning, wrong, skip, upload, sun, moon };
export type IconName = keyof typeof icons;
export function Icon({ name }: { name: IconName }) {
  return <span className={`icon icon-${name}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }}/>;
}
