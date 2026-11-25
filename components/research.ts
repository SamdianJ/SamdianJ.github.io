export type Lang = "en" | "zh";
type Copy = readonly [string, string];
export const tr = (pair: Copy, lang: Lang) => pair[lang === "zh" ? 1 : 0];

type Entry = {
  heading: Copy;
  text: Copy;
  id?: string;
  figure?: keyof typeof figures;
  detail?: Copy;
  reference?: { url: string; title: Copy };
  film?: { name: string; alt: Copy; caption: Copy };
};
export type Study = {
  slug: string;
  media: string;
  stillCover?: boolean;
  title: Copy;
  method: Copy;
  intro: Copy;
  description: Copy;
  alt: Copy;
  caption: Copy;
  entries: Entry[];
  credit?: Copy;
  sources?: { url: string; name: string }[];
};

export const figures = {
  directTimings: {
    file: "direct-step-times.webp",
    width: 1440,
    height: 704,
    alt: [
      "Step timings for two collision refresh schedules in an eight-cable pile. The median times are 3.75 and 7.61 milliseconds.",
      "八根线缆堆叠时两种碰撞检测频率的逐步计时，中位数分别为 3.75 和 7.61 毫秒。",
    ],
    caption: [
      "Eight cables with nine segments each. Both runs use a 5 ms simulation step and ten outer iterations. Across 60 host-timed steps after 20 warm-up steps, the median was 3.75 ms with one collision refresh and 7.61 ms with an extra refresh each iteration.",
      "八根线缆，每根九段。两组均采用 5 ms 仿真步长，每步做十次外层迭代。预热 20 步后的 60 步主机侧计时中，每步检测一次碰撞的中位数为 3.75 ms，每轮迭代再检测一次为 7.61 ms。",
    ],
  },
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
    media: "direct-branch",
    stillCover: true,
    title: ["Cable dynamics", "线缆动力学"],
    method: ["Newton / XPBD", "Newton / XPBD"],
    intro: [
      "My main cable project is a high-performance direct solver for single cables and branched harnesses in Newton. A separate MuJoCo prototype explored discrete elastic rods.",
      "我的主要工作是在 Newton 中为单根线缆和分支线束开发高性能直接求解器。另一项独立工作是在 MuJoCo 中试验离散弹性杆模型。",
    ],
    description: [
      "A high-performance direct solver for branched cables in Newton, and an earlier discrete elastic rod prototype in MuJoCo.",
      "面向分支线束的 Newton 高性能直接求解器，以及早期在 MuJoCo 中实现的离散弹性杆原型。",
    ],
    alt: [
      "A simulated Y-shaped cable with a gold trunk and two branches in blue and red.",
      "Y 形线束的仿真构型，金色主干在交点分成蓝、红两支。",
    ],
    caption: [
      "Newton Direct Solver. In this gravity test, the first segment is fixed. The image shows the poses of all 22 segments after 600 steps.",
      "Newton Direct Solver 的重力算例。主干首段固定，图中是第 600 步时全部 22 个杆段的位姿。",
    ],
    entries: [
      {
        id: "direct-solver",
        heading: [
          "Newton Cable Direct Solver",
          "Newton Direct Solver · XPBD 线缆求解器",
        ],
        text: [
          "Fix the trunk of a Y-shaped cable and pull on one branch. The fork moves, so the other branch responds too. I model each segment by its position and orientation. After predicting its motion, the solver measures how far connected endpoints have separated and how far their relative rotation has moved from the cable’s rest shape. Those errors determine the corrections for stretch, shear, bend and twist.",
          "固定 Y 形线束的主干，拉动一条支路，分叉点和另一条支路也会响应。我用位置和朝向描述每一段杆。预测运动后，求解器检查两个量，即相连杆段的端点错开了多少，两段的相对转角偏离静止形状多少。前者对应拉伸与剪切，后者对应弯曲与扭转。",
        ],
        detail: [
          "Each segment has six unknowns, three translations and three rotations. Working inward from the tips, the direct solver combines each branch’s stiffness and load at the fork. It then works outward to recover every segment’s correction. A fixed plug attachment can join this material tree. An outer loop alternates the material solve with the remaining joint and XPBD contact corrections, including cable self-contact.",
          "每段要求解三个平移增量和三个旋转增量。直接求解器先从两侧末端向主干消元，把每条支路的等效刚度与载荷汇到分叉点，再从根向外回代，得到每段的修正量。符合条件的线端插头固定连接也会进入材料树。外层迭代再处理剩余关节和 XPBD 接触，包括线缆自接触。",
        ],
        figure: "directTimings",
      },
      {
        id: "mujoco-der",
        reference: {
          url: "https://mujoco.readthedocs.io/en/4.0.0/modeling.html#deformable-objects",
          title: ["MuJoCo 4.0 rod documentation", "MuJoCo 4.0 一维弹性杆文档"],
        },
        heading: ["MuJoCo Cable · DER prototype", "MuJoCo Cable · DER 原型"],
        text: [
          "A cable can twist even when its centerline stays straight. In this prototype, the centerline gives each segment a tangent, and a material angle records how far its cross-section has turned about that tangent. Transporting a reference frame along the rod lets me compare bending and twist with the rod’s rest shape. Those differences store elastic energy.",
          "一根线缆即使中心线仍是直的，也可以绕轴扭转。在这个原型里，中心线给出每段的切向，材料角记录截面绕切向转了多少。把参考标架沿杆平行运输，就能用一致的坐标比较当前与静止形状的弯曲、扭转，算出储存的弹性能。",
        ],
        detail: [
          "The negative gradient of that energy gives the restoring force at each node. In the Franka replay, an interior node shares its force between the adjacent rigid segments, with a torque set by its lever arm. MuJoCo advances the robot and resolves contact. The cantilever example instead projects the forces onto joint axes. I keep these experiments as a record of the prototype now that MuJoCo 4.0 includes native rods.",
          "弹性能对节点位置的负梯度给出恢复力。在下方的 Franka 实验里，内部节点把力分给相邻两段，再按力臂施加力矩，由 MuJoCo 处理接触并推进机器人运动。悬臂算例则把恢复力折算为关节轴上的力矩。MuJoCo 4.0 已有原生一维弹性杆，这里保留早期原型及其实验记录。",
        ],
        film: {
          name: "cable",
          alt: [
            "A Franka gripper lifts a segmented cable in the MuJoCo DER experiment.",
            "MuJoCo DER 实验中，Franka 夹爪提起一根按节段着色的线缆。",
          ],
          caption: [
            "Franka cable lift in the MuJoCo DER prototype. The colored segments show how the cable bends near the gripper.",
            "MuJoCo DER 原型的 Franka 抬线回放。各杆段分别着色，便于观察夹爪附近的弯曲。",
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
