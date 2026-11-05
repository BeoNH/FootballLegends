import { BlockInputEvents, Node, Sprite, UIOpacity, UITransform } from 'cc';
import { isMobileUI } from '../app/Features';
import { UIKit } from '../app/UIKit';

const PANEL_W = 600, PANEL_H = 460;
const ICON_X = -250, TXT_X = -210;

/** Popup hướng dẫn chơi (HOW TO PLAY): nội dung tĩnh, rẽ nhánh desktop/mobile cho phần điều khiển. */
export class GuidePopup {
    readonly node: Node;

    constructor(parent: Node) {
        this.node = UIKit.node(parent, 'GuidePopup');

        // nền tối + chặn input toàn màn hình
        const dimSp = UIKit.sprite(this.node, 'black0000');
        dimSp.sizeMode = Sprite.SizeMode.CUSTOM;
        dimSp.node.getComponent(UITransform)!.setContentSize(4000, 3000);
        dimSp.node.addComponent(UIOpacity).opacity = 153;
        dimSp.node.addComponent(BlockInputEvents);

        const panel = UIKit.node(this.node, 'panel');
        UIKit.slice(panel, 'dark_blue', PANEL_W, PANEL_H);
        UIKit.slice(panel, 'navy', 280, 50, 0, 194);
        UIKit.label(panel, 'HOW TO PLAY', 'calibri40_yellow', 0, 194);
        UIKit.iconButton(panel, 'close0000', 266, 194, 1, () => this.close()).name = 'btnClose';

        // 1. Mục tiêu
        UIKit.sprite(panel, 'ball_title0000', ICON_X, 140);
        UIKit.label(panel, "Score more goals than your rival before the clock hits 90'", 'calibri20', TXT_X, 140, 0);

        // 2. Điều khiển
        let jumpText: string;
        if (isMobileUI()) {
            jumpText = 'Press JUMP twice for a double jump';
            const btns: { cap: string; icon?: string; scale?: number; rot?: number }[] = [
                { cap: 'LEFT', icon: 'arrow_icon0000', scale: 0.6, rot: 180 },
                { cap: 'RIGHT', icon: 'arrow_icon0000', scale: 0.6, rot: 0 },
                { cap: 'JUMP', icon: 'arrow_icon0000', scale: 0.6, rot: 90 },
                { cap: 'SHOOT', icon: 'shoot_icon0000', scale: 0.6 },
                { cap: '' },
                { cap: 'SUPER', icon: 'icon_ball0000', scale: 0.7 },
            ];
            btns.forEach((b, i) => {
                const x = -225 + 90 * i;
                UIKit.sprite(panel, 'btn_bg0000', x, 75);
                if (b.icon) {
                    const ic = UIKit.sprite(panel, b.icon, x, 75).node;
                    ic.setScale(b.scale!, b.scale!, 1);
                    if (b.rot) ic.setRotationFromEuler(0, 0, b.rot);
                } else {
                    UIKit.label(panel, 'SLIDE', 'calibri16', x, 75);
                }
                if (b.cap) UIKit.label(panel, b.cap, 'calibri16', x, 30);
            });
        } else {
            jumpText = 'Press UP / W to jump, twice for a double jump';
            UIKit.sprite(panel, 'help0000', -110, 65);
            UIKit.sprite(panel, 'help0001', 110, 65);
        }
        UIKit.label(panel, jumpText, 'calibri18', 0, 8);

        // 3. Super
        UIKit.label(panel, 'Each player has one SUPER: use it when the ball icon is full', 'calibri18', 0, -22);

        // 4-6. Chi tiết skill
        this.skillRow(panel, 'icon_ball0000', 0.8, -68, 'FIREBALL', 'A blazing shot at top speed');
        this.skillRow(panel, 'icon_ball0001', 0.8, -125, 'TELEPORT', 'Vanish, appear behind the ball and shoot it');
        this.skillRow(panel, 'shoot_icon0000', 0.7, -180, 'SLIDE', 'Slide into a rival to knock them down');
    }

    /** 1 hàng skill: icon trái + tên (vàng) + mô tả. */
    private skillRow(panel: Node, icon: string, scale: number, y: number, name: string, desc: string): void {
        UIKit.sprite(panel, icon, ICON_X, y).node.setScale(scale, scale, 1);
        UIKit.label(panel, name, 'calibri26_yellow', TXT_X, y + 12, 0);
        UIKit.label(panel, desc, 'calibri18', TXT_X, y - 14, 0);
    }

    init(): void { this.node.active = false; }
    open(): void { this.node.active = true; }
    close(): void { this.node.active = false; }
}
