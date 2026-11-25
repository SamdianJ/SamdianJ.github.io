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
    title: ["Calibration", "仿真标定"],
    method: ["Real2Sim / System identification", "Real2Sim / 系统辨识"],
    intro: [
      "Which measurements constrain a model, and does the fit survive a change of task?",
      "哪些测量能约束模型参数？换一种负载后，同一组参数还能预测运动吗？",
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
      "Franka moves an RJ45 plug between rack ports in RoboFinals. The insertion-force measurements below come from a separate Piper experiment.",
      "Franka 在 RoboFinals 机柜场景中拔出插头并换孔。下文的插入力数据来自另一组 Piper 真机实验。",
    ],
    entries: [
      {
        id: "measured-cable",
        figure: "release",
        heading: ["A 17 cm cable in free release", "17 cm 自由段的释放运动"],
        text: [
          "Static shapes constrained bending stiffness and clamp angle. On the no-plug release recording, changing from viscous bending to a standard linear solid reduced coordinate RMSE from 1.598 to 0.844 mm. With the plug attached, error was still 10.301 mm against a 4 mm limit. The fit did not pass validation across loads.",
          "先用静态形状约束弯曲刚度和夹持角。对无插头释放记录，引入标准线性固体模型后，坐标 RMSE 从 1.598 降至 0.844 mm。加上插头后仍为 10.301 mm，高于 4 mm 门槛，跨负载验证尚未通过。",
        ],
      },
      {
        id: "rj45-insertion",
        figure: "insertion",
        heading: ["What produces the insertion force?", "插入力从哪里来"],
        text: [
          "Five Piper recordings put peak axial force between 11.03 and 11.59 N. The latch-only simulation peaked near 4.01 N. CAE helped isolate the metal-contact contribution. Adding a depth-dependent load brought the simulated peak to about 11.12 N. Worst peak error across the five development recordings was 4.12%. Independent validation is still open.",
          "五次 Piper 真机记录的轴向力峰值为 11.03–11.59 N。只建模卡扣时，仿真峰值约为 4.01 N。借助 CAE 区分金属触片的贡献，再加入随插入深度变化的等效载荷，峰值达到约 11.12 N。五次开发记录的最坏峰值误差为 4.12%，仍待独立数据验证。",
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
      {
        heading: ["From fitting to a robot task", "从拟合到机器人任务"],
        text: [
          "Newton Calibration and TaskTuning connect evidence, parameter search, numerical refinement and held-out evaluation. In a separate Franka benchmark, a 64-segment cable links the robot’s actions to a full unplug-and-reinsert task. Pressing the latch, withdrawing cleanly and leaving the plug seated are scored separately.",
          "Newton Calibration 与 TaskTuning 串联测量证据、参数搜索、数值加密和留出验证。另一组 Franka 实验使用 64 段线缆完成按压、拔出和换孔，并分别检查弹片解锁、松爪后插头就位和机械臂退出线圈。",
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
