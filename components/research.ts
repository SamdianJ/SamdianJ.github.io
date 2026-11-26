export type Lang = "en" | "zh";
type Copy = readonly [string, string];
export const tr = (pair: Copy, lang: Lang) => pair[lang === "zh" ? 1 : 0];

type Entry = {
  heading: Copy;
  text: Copy;
  id?: string;
  figure?: keyof typeof figures;
  reference?: { url: string; title: Copy };
  film?: { name: string; alt: Copy; caption: Copy };
};
export type Study = {
  slug: string;
  media: string;
  title: Copy;
  method: Copy;
  intro: Copy;
  description: Copy;
  alt: Copy;
  leadFilm?: { name: string; alt: Copy };
  caption?: Copy;
  entries: Entry[];
  credit?: Copy;
  sources?: { url: string; name: string }[];
};

export const figures = {
  release: {
    file: "cable-release-fit.webp",
    width: 1920,
    height: 960,
    alt: [
      "Measured points and fitted SLS trajectory at 150 mm along the cable.",
      "距夹持端 150 mm 处的实测点与 SLS 拟合轨迹。",
    ],
    caption: [
      "Vertical position 150 mm from the clamp. The chart shows all 31 samples. The fit excludes the first three frames and the reported coordinate RMSE covers all tracked positions.",
      "距夹持端 150 mm 处的垂向坐标，共 31 个采样点。评分排除前三帧。正文中的坐标 RMSE 汇总全部跟踪点。",
    ],
  },
  insertion: {
    file: "rj45-force-curves.webp",
    width: 1440,
    height: 960,
    alt: [
      "Axial and lateral force over time for five Piper recordings and a closed-loop simulation.",
      "五次 Piper 实测与闭环仿真的轴向力、横向合力随时间变化。",
    ],
    caption: [
      "Five development recordings are shown in gray and the simulated total force in blue. In the upper panel, the dashed and dotted lines separate the contact reaction from the added load.",
      "灰线为五次开发记录，蓝线为仿真总反力。上图还用虚线和点线分别表示接触反力与等效载荷。",
    ],
  },
  pad: {
    file: "pad-displacement.webp",
    width: 1495,
    height: 845,
    alt: [
      "Upper pad displacement magnitude at 70 ms.",
      "70 ms 时上垫节点的位移幅值。",
    ],
    caption: [
      "Upper-pad displacement magnitude at 70 ms in the high-resolution VBD run.",
      "高精度 VBD 压缩实验中，上触觉垫在 70 ms 时的位移幅值。",
    ],
  },
  fingers: {
    file: "tactile-maps.webp",
    width: 1280,
    height: 976,
    alt: [
      "A constrained cube held by a Tesollo hand, with five separate force maps beneath.",
      "Tesollo 灵巧手接触受约束方块，下方是五个指尖各自的力图。",
    ],
    caption: [
      "At 4.00 s in the fixed-cube replay, each panel shows the force per sensing element. Numbers above each map give that finger’s total normal force.",
      "固定方块回放的 4.00 s 时刻。每个面板显示各感测单元的法向力，上方数字是该指的法向合力。",
    ],
  },
} as const;

export const studies: Study[] = [
  {
    slug: "cable-rod-simulation",
    media: "direct-demo",
    title: ["Cable dynamics", "线缆动力学"],
    method: ["Newton / MuJoCo", "Newton / MuJoCo"],
    intro: [
      "Two projects explore how cables move when a robot grasps a plug, lifts a lead or guides a harness through several points of contact.",
      "机械臂抓起插头、提起线缆或整理线束时，线缆会怎样弯曲，又会在哪里发生接触？这两个项目分别在 Newton 和 MuJoCo 中展示了这些操作。",
    ],
    description: [
      "A high-performance cable solver for Newton and an earlier MuJoCo prototype for manipulating flexible leads.",
      "面向线缆与分支线束的 Newton 高性能求解器，以及用于带线插头操作的早期 MuJoCo 原型。",
    ],
    alt: [
      "A robot gripper beside blue cables routed through fixtures on a workbench.",
      "机械臂夹爪位于理线台上方，蓝色线缆穿过多个固定件。",
    ],
    entries: [
      {
        id: "direct-solver",
        heading: ["Newton Cable Direct Solver", "Newton Direct Solver"],
        text: [
          "My main cable solver handles single cables and branched harnesses in Newton. It supports bending, twisting, self-contact and contact with rigid objects, so a robot can guide a cable through fixtures while other segments remain in contact.",
          "这是我在线缆仿真上的主要工作。它能模拟单根线缆和分支线束的弯曲、扭转、自接触，以及线缆与夹具的接触，可用于机械臂牵引线缆、绕过固定件和多点理线。",
        ],
        reference: {
          url: "https://github.com/SamdianJ/DLO/tree/main/direct",
          title: [
            "GitHub · DLO/direct (private)",
            "GitHub 源码 · DLO/direct（私有）",
          ],
        },
        film: {
          name: "direct-demo",
          alt: [
            "Cable bending and twisting tests, followed by robotic cable routing and a multi-contact comparison.",
            "线缆弯曲与扭转测试、机械臂理线和多接触场景对照。",
          ],
          caption: [
            "1:29 · From bending and torsion tests to robot cable routing.",
            "1:29 · 从弯曲、扭转测试到机械臂理线。",
          ],
        },
      },
      {
        id: "mujoco-der",
        heading: ["MuJoCo Cable · DER prototype", "MuJoCo Cable · DER 原型"],
        text: [
          "I used this earlier MuJoCo prototype to simulate how a cable bends and twists as a robot moves its plug. In the demo, a gripper lifts the plug from the floor and the trailing cable changes shape as it is pulled.",
          "这项早期 MuJoCo 原型用来模拟带线插头操作中的弯曲和扭转。片中夹爪从地面提起插头，拖在后方的线缆随牵引改变形状。",
        ],
        reference: {
          url: "https://github.com/SamdianJ/DLO/tree/main/mujoco_der",
          title: [
            "GitHub · DLO/mujoco_der (private)",
            "GitHub 源码 · DLO/mujoco_der（私有）",
          ],
        },
        film: {
          name: "mujoco-demo",
          alt: [
            "A gripper grasps a green plug beside a blue cabinet and lifts it with the cable attached.",
            "夹爪在蓝色机柜旁抓住绿色插头，连同线缆一起提起。",
          ],
          caption: [
            "0:55 · Lifting a tethered plug beside a cabinet.",
            "0:55 · 机柜旁的带线插头抓取与提起。",
          ],
        },
      },
    ],
  },
  {
    sources: [
      {
        name: "Newton Calibration",
        url: "https://github.com/SamdianJ/newton-calibration-public",
      },
      {
        name: "Calibration Examples",
        url: "https://github.com/SamdianJ/newton-calibration-examples",
      },
      { name: "TaskTuning", url: "https://github.com/SamdianJ/TaskTuning" },
    ],
    slug: "newton-tuning",
    media: "calibration",
    leadFilm: {
      name: "rj45-replug-v4",
      alt: [
        "Side-by-side views of the Franka Panda and its gripper moving an RJ45 plug between two rack ports.",
        "左右画面同步显示 Franka Panda 全景与夹爪将 RJ45 插头移至相邻网口的近景。",
      ],
    },
    title: ["Calibration", "仿真标定"],
    method: ["Real2Sim / System identification", "Real2Sim / 系统辨识"],
    intro: [
      "I matched the successful RJ45 replug trajectory, then tested a familiar failure from the same starting position. On a real socket, pulling without pressing the latch leaves the plug locked in place. The simulation reproduces that failure. Separate physical experiments supply the measurements for insertion force and cable bending.",
      "我先在仿真中对齐了 RJ45 成功换孔时按压、拔出和重新插入的轨迹，再从同一初态尝试直接拔线。和真实网口一样，不按住弹片，插头就拔不出来。插入时需要多大的力、线缆怎样弯曲，则分别用实物实验标定。",
    ],
    description: [
      "Measured cable motion, RJ45 insertion forces and tactile-pad compression.",
      "用实测线缆轨迹、RJ45 插入力和触觉垫压缩位移场约束模型。",
    ],
    alt: [
      "Close view of a gripper carrying a teal RJ45 cable at a rack of sockets.",
      "机械夹爪在机柜前持握青色 RJ45 网线插头。",
    ],
    caption: [
      "Successful replug. The Franka Panda presses the latch, withdraws the plug and seats it in the adjacent port. The plug stays in place when the gripper opens and retreats.",
      "成功换孔。Franka Panda 按住弹片，拔出网线，再插入相邻网口。夹爪张开并撤离后，插头仍扣在目标孔中。",
    ],
    entries: [
      {
        id: "latch-release",
        heading: ["What happens if the robot just pulls?", "不按弹片，插头能拔出来吗？"],
        text: [
          "Starting from the same latched position, the gripper can pull on the back of the plug and still leave it locked in the socket. To isolate the latch’s role, I replayed the successful joint commands and disabled only fingertip contact with the latch. In the first 2.15 s the plug moved outward by just 0.17 mm. With contact restored, it travelled 39.86 mm and cleared the socket.",
          "夹爪抓住线尾直接往外拉，插头仍扣在原孔里。为了单独检验弹片的作用，我重放了成功示范的关节指令，只关闭指尖与弹片的接触。前 2.15 秒内，插头最大外移仅 0.17 mm。允许指尖按住弹片时，插头外移 39.86 mm，顺利出孔。",
        ],
        film: {
          name: "rj45-latch",
          alt: [
            "Paired Franka simulations showing a plug held by its latch and a plug released by the gripper.",
            "并排比较 Franka 按住弹片拔出插头，以及弹片仍扣在孔内的仿真回放。",
          ],
          caption: [
            "The final pair uses identical robot commands. The finger presses the latch on the left. Finger contact with the latch is disabled on the right.",
            "影片最后一组回放使用相同的机器人指令。左侧指尖压住弹片，右侧关闭了指尖与弹片的接触。",
          ],
        },
      },
      {
        id: "rj45-insertion",
        figure: "insertion",
        heading: ["Measuring the force to seat a plug", "插入网线需要多大的力？"],
        text: [
          "In a separate experiment, five insertions on a Piper robot gave peak axial forces of 11.03–11.59 N. Modelling the latch alone gave about 4.01 N. I used CAE to estimate how the metal contacts load the plug as it goes in. With that contribution included, the calibrated plug model peaked at 11.12 N. In the full Franka task, insertion force is still too high in the run checked.",
          "在独立的 Piper 真机实验中，五次插入测得的轴向力峰值为 11.03–11.59 N。只模拟弹片时，峰值约为 4.01 N。我用 CAE 估计金属触片随插入深度施加的载荷，将它计入后，插头模型的峰值达到 11.12 N。在已核查的 Franka 整机换孔记录中，插入力仍然偏高。",
        ],
        reference: {
          url: "https://samdianj.github.io/TaskTuning/",
          title: ["TaskTuning · Calibration experiments and measurements", "TaskTuning 标定主页 · 实物实验与测量结果"],
        },
      },
      {
        id: "measured-cable",
        figure: "release",
        heading: ["Cable stiffness and damping", "线缆的弯曲刚度与阻尼"],
        text: [
          "I fitted bending stiffness to the resting shapes of a 17 cm cable span, then used video of its motion after release to estimate damping and relaxation. On the bare cable, the refined model reduced coordinate RMSE from 1.598 to 0.844 mm. Attaching a plug raised the error to 10.301 mm, above the 4 mm validation limit.",
          "我用 17 cm 线缆自由段的静态弯曲形状拟合弯曲刚度，再用松开后摆动、衰减的实拍轨迹估计阻尼和松弛参数。在无插头记录上，改进模型后，跟踪点的坐标均方根误差从 1.598 降到 0.844 mm。装上插头后误差为 10.301 mm，超过 4 mm 的验证门槛。",
        ],
      },
      {
        id: "pad-compression",
        figure: "pad",
        heading: ["Two pads under compression", "上下触觉垫受压"],
        text: [
          "I matched the upper and lower pad displacement fields to transient CAE results over 0–80 ms. Relative to the same baseline, the displacement error fell by 42.68% in a single high-resolution run and by 38.79% at the median of three lower-cost runs. Normal force was checked separately and retained a residual on each pad.",
          "在 0–80 ms 内逐帧对照上下垫的位移场与瞬态 CAE 结果。相对同一基线，高精度配置的单次位移误差下降 42.68%，展示配置三次运行的中位数下降 38.79%。另行检查法向力时，两侧触觉垫仍有偏差。",
        ],
      },
    ],
  },
  {
    slug: "tactile-sensing",
    media: "tactile",
    title: ["Tactile sensing", "触觉仿真"],
    method: ["Deformable pads / Force maps", "软垫形变 / 力图"],
    intro: [
      "What can a simulated fingertip tell us about a contact we cannot see?",
      "怎样从指尖形变读出被夹爪遮住的接触？",
    ],
    description: [
      "From deforming gel pads to synchronous force maps across five fingertips.",
      "从凝胶垫的接触形变，到灵巧手五指同步的法向力图。",
    ],
    alt: [
      "Tesollo robotic fingers in contact with a yellow cube.",
      "Tesollo 五指接触黄色方块。",
    ],
    caption: [
      "Tesollo hand with DEX-01 fingertips. The cube is kinematically constrained during this recording. The five panels show simultaneous normal-force maps.",
      "Tesollo 灵巧手搭载 DEX-01 指尖。录制时方块受运动学约束，五个面板同步显示各指的法向力。",
    ],
    entries: [
      {
        heading: ["Deformation as a sensor signal", "将形变转成触觉信号"],
        text: [
          "I started with single- and dual-pad contacts in Genesis and UIPC. In the Newton implementation, MuJoCo advances the rigid robot while a local VBD world deforms the pads. The gripper gap and object pose connect the two worlds. The sensor reads out depth, tactile RGB and marker displacement.",
          "我先在 Genesis 和 UIPC 中搭建单垫、双垫接触。在 Newton 实现里，MuJoCo 推进刚体机器人，VBD 在局部坐标系推进软垫。两者交换夹爪开合距离和物体相对位姿，输出深度、触觉 RGB 和标记点位移。",
        ],
      },
      {
        figure: "fingers",
        heading: ["One hand, five force maps", "五指独立加载与卸载"],
        text: [
          "I integrated the DEX-01 fingertip model with RoboFinals and checked each Tesollo finger independently. A simulation fixture applied 0.981 N. The settled readout was 0.98112 N and returned to zero after release. This checks the force readout under a known load. Hardware accuracy needs a separate measurement.",
          "我把 DEX-01 指尖模型接入 RoboFinals，对 Tesollo 五指逐一加载和卸载。仿真夹具的已知载荷为 0.981 N，稳态读数为 0.98112 N，释放后归零。这项测试检验了读出链路。硬件精度还需要单独实测。",
        ],
      },
      {
        heading: ["Tactile input for grasping", "抓取任务中的触觉观测"],
        text: [
          "An Isaac Lab replay follows a Piper gripper picking a cork stopper. A separate hydroelastic grasp environment combines 37 robot-state values with two 8 × 8 × 3 contact grids. The full observation has 421 values.",
          "Isaac Lab 单环境回放记录 Piper 抓取软木塞时的软垫响应。另一套水弹性接触抓取环境把 37 维刚体状态与两侧 8 × 8 × 3 接触网格拼接，策略观测共 421 维。",
        ],
      },
    ],
    credit: [
      "DEX-01 sensor model by Analog Devices. Hand model by Tesollo. Simulation and readout integration in RoboFinals / Newton.",
      "DEX-01 指尖模型来自 Analog Devices，手模型来自 Tesollo。本地工作为 RoboFinals / Newton 仿真接入与读出验证。",
    ],
  },
  {
    slug: "monolithic-solver",
    media: "monolithic",
    title: ["Monolithic solver", "Monolithic 求解器"],
    method: ["Implicit dynamics / Contact", "隐式动力学 / 接触"],
    intro: [
      "How do rigid links and deformable materials respond when they share one implicit step?",
      "当刚体关节与可变形材料共用一个隐式时间步，接触载荷怎样在它们之间传递？",
    ],
    description: [
      "A Newton solver for coupled rigid bodies, articulations, cloth, rods and soft solids.",
      "在 Newton 的同一隐式时间步中求解关节、刚体、布料、弹性杆和软体。",
    ],
    alt: [
      "A blue cap above the neck of a bottle in an isolated threaded-cap simulation.",
      "独立瓶盖机构实验中，蓝色瓶盖离开瓶颈。",
    ],
    caption: [
      "Threaded-cap prototype. The neck is fixed and an explicit compliant thread force acts on the free cap. This is a separate experiment from the bottle grasp.",
      "独立瓶盖机构原型。瓶颈固定，显式柔顺螺纹力作用于自由瓶盖。抓瓶形变来自另一次实验。",
    ],
    entries: [
      {
        heading: ["One implicit step", "统一隐式时间步"],
        text: [
          "I work on an experimental Newton solver that advances articulations, free rigid bodies, tetrahedral solids, thin shells and discrete rods in one nonlinear system. Material and contact terms enter the same residual. A scaled preconditioned conjugate-gradient solve supplies each search direction.",
          "我在 Newton 中开发实验性统一求解器，将关节树、独立刚体、四面体软体、薄壳和离散杆放入同一个非线性系统。材料项和接触项共同构成残差，用缩放预条件共轭梯度法计算搜索方向。",
        ],
      },
      {
        heading: ["Contact across geometries", "不同几何之间的接触"],
        text: [
          "The integration branch includes thin-shell point-cloud contact, cable self-contact and cable-to-cable contact, and floating-base articulation trees. The cable contact stage uses discrete, frictionless checks. Four FP32 CUDA cable scenes met their recorded physical criteria.",
          "本地集成分支已纳入薄壳点云接触、线缆自接触和互接触，以及浮动基座关节树。线缆互碰阶段采用无摩擦离散检测，四组 FP32 CUDA 场景通过了各自的物理验收。",
        ],
      },
      {
        heading: ["Reading a grasp replay", "如何看抓瓶回放"],
        text: [
          "The homepage film replays the recorded solver states of an articulated hand compressing and lifting a deformable bottle. The run achieved the lift and deformation targets. It missed an additional hold-speed limit. Multiple tetrahedral bodies in contact remain a separate development stage.",
          "首页影片按求解器记录的状态回放关节手挤压并抬升柔性瓶身的过程。该次实验达到了形变和抬升目标，持握速度未达到额外验收门槛。多个四面体软体之间的接触仍在独立开发阶段。",
        ],
      },
    ],
    credit: [
      "Bottle and cap geometry generated for the experiments. Hand geometry in the bottle-grasp film comes from GraspIt! HumanHand20DOF, via GraspIt2URDF.",
      "瓶身与瓶盖几何为实验程序生成。抓瓶影片使用 GraspIt! HumanHand20DOF 手模型，经 GraspIt2URDF 转换。",
    ],
  },
];

export const localePath = (lang: Lang, path: string) =>
  (lang === "zh" ? "/zh" : "") + path;
export const mediaPath = (file: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/media/" + file;
